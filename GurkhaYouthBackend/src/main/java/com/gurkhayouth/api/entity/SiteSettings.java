package com.gurkhayouth.api.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "site_settings")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SiteSettings extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "center_name", nullable = false, length = 150)
    private String centerName;

    @Column(nullable = false, length = 255)
    private String tagline;

    @Column(name = "logo_url", length = 500)
    private String logoUrl;

    @Column(nullable = false, length = 60)
    private String phone;

    @Column(name = "secondary_phone", length = 60)
    private String secondaryPhone;

    @Column(nullable = false, length = 160)
    private String email;

    @Column(nullable = false, length = 300)
    private String address;

    @Column(name = "whatsapp_number", length = 40)
    private String whatsappNumber;

    @Column(name = "whatsapp_community_url", length = 500)
    private String whatsappCommunityUrl;

    @Column(name = "facebook_url", length = 500)
    private String facebookUrl;

    @Column(name = "instagram_url", length = 500)
    private String instagramUrl;

    @Column(name = "youtube_url", length = 500)
    private String youtubeUrl;

    @Column(name = "tiktok_url", length = 500)
    private String tiktokUrl;

    @Column(name = "banner_enabled", nullable = false)
    private boolean bannerEnabled;

    @Column(name = "banner_text", length = 300)
    private String bannerText;

    @Column(name = "banner_link_text", length = 80)
    private String bannerLinkText;

    @Column(name = "banner_link_url", length = 300)
    private String bannerLinkUrl;

    @Column(name = "hero_kicker", length = 120)
    private String heroKicker;

    @Column(name = "hero_headline", length = 220)
    private String heroHeadline;

    @Column(name = "hero_subheadline", columnDefinition = "TEXT")
    private String heroSubheadline;

    @Column(name = "stat_trainees_count", nullable = false)
    private Integer statTraineesCount;

    @Column(name = "stat_trainees_label", nullable = false, length = 80)
    private String statTraineesLabel;

    @Column(name = "stat_selections_count", nullable = false)
    private Integer statSelectionsCount;

    @Column(name = "stat_selections_label", nullable = false, length = 80)
    private String statSelectionsLabel;

    @Column(name = "pwa_banner_title", length = 120)
    private String pwaBannerTitle;

    @Column(name = "pwa_banner_subtitle", length = 255)
    private String pwaBannerSubtitle;

    @Column(name = "map_embed_url", columnDefinition = "TEXT")
    private String mapEmbedUrl;

    @Column(name = "hotline_phone", length = 60)
    private String hotlinePhone;

    @Column(name = "support_hours_label", length = 100)
    private String supportHoursLabel;

    @Column(name = "about_heading", length = 220)
    private String aboutHeading;

    @Column(name = "about_description", columnDefinition = "TEXT")
    private String aboutDescription;

    @Column(name = "about_video_url", length = 500)
    private String aboutVideoUrl;

    @Column(name = "about_image_url", length = 500)
    private String aboutImageUrl;

    @Column(name = "cta_banner_title", length = 220)
    private String ctaBannerTitle;

    @Column(name = "cta_banner_subtitle", length = 300)
    private String ctaBannerSubtitle;

    @Column(name = "recruitment_disclaimer", columnDefinition = "TEXT")
    private String recruitmentDisclaimer;

    @Column(name = "testimonials_bg_url", columnDefinition = "TEXT")
    private String testimonialsBgUrl;
}
