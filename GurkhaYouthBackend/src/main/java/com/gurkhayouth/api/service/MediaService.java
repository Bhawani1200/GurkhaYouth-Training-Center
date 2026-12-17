package com.gurkhayouth.api.service;

import com.gurkhayouth.api.common.BadRequestException;
import com.gurkhayouth.api.common.ResourceNotFoundException;
import com.gurkhayouth.api.dto.MediaDtos;
import com.gurkhayouth.api.entity.MediaAsset;
import com.gurkhayouth.api.repository.MediaAssetRepository;
import lombok.RequiredArgsConstructor;
import org.apache.tika.Tika;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class MediaService {

    private static final Map<String, String> ALLOWED_MIME_EXTENSIONS = Map.of(
            "image/jpeg", ".jpg",
            "image/png", ".png",
            "image/webp", ".webp",
            "application/pdf", ".pdf"
    );

    private final MediaAssetRepository mediaAssetRepository;
    private final Tika tika = new Tika();

    @Value("${app.storage.upload-dir:./uploads}")
    private String uploadDir;

    @Value("${app.storage.public-base-url:http://localhost:8080}")
    private String publicBaseUrl;

    public List<MediaAsset> search(String category, String q) {
        return mediaAssetRepository.search(category, q);
    }

    public List<MediaAsset> listGalleryPublic() {
        return mediaAssetRepository.findByCategoryOrderByCreatedAtDesc("Gallery");
    }

    public List<MediaAsset> listGalleryHighlights() {
        List<MediaAsset> highlights = mediaAssetRepository.findByShowOnHomeTrueOrderByDisplayOrderAscCreatedAtDesc();
        if (highlights.isEmpty()) {
            List<MediaAsset> all = listGalleryPublic();
            return all.size() > 6 ? all.subList(0, 6) : all;
        }
        return highlights.size() > 6 ? highlights.subList(0, 6) : highlights;
    }

    @Transactional
    public MediaAsset uploadLocalFile(MultipartFile file, String title, String category, String description,
                                      String categoryLabel, String captionTitle, String locationOrBatch,
                                      boolean showOnHome, Integer displayOrder) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("File is required");
        }
        if (file.getSize() > 15L * 1024 * 1024) {
            throw new BadRequestException("File exceeds maximum 15 MB limit");
        }

        try {
            // Strict Apache Tika MIME verification on actual file bytes
            String detectedMime = tika.detect(file.getInputStream(), file.getOriginalFilename());
            if (!ALLOWED_MIME_EXTENSIONS.containsKey(detectedMime)) {
                throw new BadRequestException("Unsupported file type: " + detectedMime
                        + ". Allowed: JPG, PNG, WebP, PDF.");
            }

            String ext = ALLOWED_MIME_EXTENSIONS.get(detectedMime);
            String safeFilename = UUID.randomUUID() + ext;

            Path targetDir = Paths.get(uploadDir).toAbsolutePath().normalize();
            Files.createDirectories(targetDir);
            Path targetFile = targetDir.resolve(safeFilename);
            file.transferTo(targetFile.toFile());

            String fileUrl = publicBaseUrl.replaceAll("/$", "") + "/uploads/" + safeFilename;

            MediaAsset asset = MediaAsset.builder()
                    .title(title != null && !title.isBlank() ? title.trim() : file.getOriginalFilename())
                    .category(category != null && !category.isBlank() ? category : "Others")
                    .categoryLabel(categoryLabel != null && !categoryLabel.isBlank() ? categoryLabel.toUpperCase() : "PHYSICAL DRILL")
                    .captionTitle(captionTitle != null && !captionTitle.isBlank() ? captionTitle : title)
                    .locationOrBatch(locationOrBatch != null && !locationOrBatch.isBlank() ? locationOrBatch : "Pokhara Campus")
                    .showOnHome(showOnHome)
                    .displayOrder(displayOrder != null ? displayOrder : 0)
                    .storageType("LOCAL_UPLOAD")
                    .fileUrl(fileUrl)
                    .mimeType(detectedMime)
                    .fileSizeBytes(file.getSize())
                    .description(description)
                    .build();

            return mediaAssetRepository.save(asset);
        } catch (IOException e) {
            throw new IllegalStateException("Failed to store uploaded file", e);
        }
    }

    @Transactional
    public MediaAsset createGoogleDriveAsset(MediaDtos.GoogleDriveMediaRequest req) {
        MediaAsset asset = MediaAsset.builder()
                .title(req.getTitle().trim())
                .category(req.getCategory())
                .categoryLabel(req.getCategoryLabel() != null && !req.getCategoryLabel().isBlank()
                        ? req.getCategoryLabel().toUpperCase() : "PHYSICAL DRILL")
                .captionTitle(req.getCaptionTitle() != null && !req.getCaptionTitle().isBlank()
                        ? req.getCaptionTitle() : req.getTitle().trim())
                .locationOrBatch(req.getLocationOrBatch() != null && !req.getLocationOrBatch().isBlank()
                        ? req.getLocationOrBatch() : "Pokhara Campus")
                .showOnHome(req.isShowOnHome())
                .displayOrder(req.getDisplayOrder() != null ? req.getDisplayOrder() : 0)
                .storageType("GOOGLE_DRIVE")
                .fileUrl(req.getFileUrl().trim())
                .mimeType(req.getMimeType() != null && !req.getMimeType().isBlank()
                        ? req.getMimeType() : "application/octet-stream")
                .description(req.getDescription())
                .build();
        return mediaAssetRepository.save(asset);
    }

    @Transactional
    public void delete(Long id) {
        MediaAsset asset = mediaAssetRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Media asset not found"));

        if ("LOCAL_UPLOAD".equals(asset.getStorageType()) && asset.getFileUrl() != null) {
            int idx = asset.getFileUrl().lastIndexOf("/uploads/");
            if (idx >= 0) {
                String filename = asset.getFileUrl().substring(idx + "/uploads/".length());
                Path filePath = Paths.get(uploadDir).toAbsolutePath().normalize().resolve(filename);
                try {
                    Files.deleteIfExists(filePath);
                } catch (IOException ignored) {
                }
            }
        }
        mediaAssetRepository.delete(asset);
    }
}
