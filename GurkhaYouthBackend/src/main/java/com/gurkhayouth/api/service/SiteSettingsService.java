package com.gurkhayouth.api.service;

import com.gurkhayouth.api.entity.SiteSettings;
import com.gurkhayouth.api.repository.SiteSettingsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class SiteSettingsService {

    private final SiteSettingsRepository siteSettingsRepository;

    public SiteSettings getSettings() {
        return siteSettingsRepository.findAll().stream()
                .findFirst()
                .orElseGet(() -> siteSettingsRepository.save(SiteSettings.builder()
                        .centerName("GurkhaYouth Training Center")
                        .tagline("Disciplined Pre-Recruitment Training for British Army & Singapore Police Force")
                        .phone("+977-9856012345")
                        .email("info@gurkhayouth.com.np")
                        .address("Amarsingh Chowk, Pokhara-10, Kaski, Nepal")
                        .bannerEnabled(true)
                        .statTraineesCount(1450)
                        .statTraineesLabel("Trainees Trained")
                        .statSelectionsCount(320)
                        .statSelectionsLabel("Final Selections")
                        .testimonialsBgUrl("/images/field.jpg")
                        .build()));
    }

    @Transactional
    public SiteSettings updateSettings(SiteSettings updated) {
        SiteSettings current = getSettings();
        current.setCenterName(updated.getCenterName());
        current.setTagline(updated.getTagline());
        current.setLogoUrl(updated.getLogoUrl());
        current.setPhone(updated.getPhone());
        current.setSecondaryPhone(updated.getSecondaryPhone());
        current.setEmail(updated.getEmail());
        current.setAddress(updated.getAddress());
        current.setWhatsappNumber(updated.getWhatsappNumber());
        current.setWhatsappCommunityUrl(updated.getWhatsappCommunityUrl());
        current.setFacebookUrl(updated.getFacebookUrl());
        current.setInstagramUrl(updated.getInstagramUrl());
        current.setYoutubeUrl(updated.getYoutubeUrl());
        current.setTiktokUrl(updated.getTiktokUrl());
        current.setBannerEnabled(updated.isBannerEnabled());
        current.setBannerText(updated.getBannerText());
        current.setBannerLinkText(updated.getBannerLinkText());
        current.setBannerLinkUrl(updated.getBannerLinkUrl());
        current.setHeroKicker(updated.getHeroKicker());
        current.setHeroHeadline(updated.getHeroHeadline());
        current.setHeroSubheadline(updated.getHeroSubheadline());
        current.setStatTraineesCount(updated.getStatTraineesCount() != null ? updated.getStatTraineesCount() : 0);
        current.setStatTraineesLabel(updated.getStatTraineesLabel());
        current.setStatSelectionsCount(updated.getStatSelectionsCount() != null ? updated.getStatSelectionsCount() : 0);
        current.setStatSelectionsLabel(updated.getStatSelectionsLabel());
        current.setPwaBannerTitle(updated.getPwaBannerTitle());
        current.setPwaBannerSubtitle(updated.getPwaBannerSubtitle());
        current.setMapEmbedUrl(updated.getMapEmbedUrl());
        current.setHotlinePhone(updated.getHotlinePhone());
        current.setSupportHoursLabel(updated.getSupportHoursLabel());
        current.setAboutHeading(updated.getAboutHeading());
        current.setAboutDescription(updated.getAboutDescription());
        current.setAboutVideoUrl(updated.getAboutVideoUrl());
        current.setAboutImageUrl(updated.getAboutImageUrl());
        current.setCtaBannerTitle(updated.getCtaBannerTitle());
        current.setCtaBannerSubtitle(updated.getCtaBannerSubtitle());
        current.setRecruitmentDisclaimer(updated.getRecruitmentDisclaimer());
        current.setTestimonialsBgUrl(updated.getTestimonialsBgUrl());
        return siteSettingsRepository.save(current);
    }
}
