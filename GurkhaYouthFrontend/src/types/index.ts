export interface SiteSettings {
  centerName: string;
  tagline: string;
  phone: string;
  hotlinePhone?: string;
  supportHoursLabel?: string;
  email: string;
  address: string;
  whatsappNumber?: string;
  whatsappCommunityUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  tiktokUrl?: string;
  heroKicker?: string;
  heroHeadline?: string;
  heroSubheadline?: string;
  aboutHeading?: string;
  aboutDescription?: string;
  aboutVideoUrl?: string;
  aboutImageUrl?: string;
  ctaBannerTitle?: string;
  ctaBannerSubtitle?: string;
  recruitmentDisclaimer?: string;
  statTraineesCount: number;
  statTraineesLabel: string;
  statSelectionsCount: number;
  statSelectionsLabel: string;
  mapEmbedUrl?: string;
  testimonialsBgUrl?: string;
}

export interface HeroSlide {
  id: number;
  eyebrowLabel?: string;
  title: string;
  subtitle?: string;
  caption?: string;
  imageUrl: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  displayOrder: number;
  active: boolean;
}

export interface HighlightPillar {
  id: number;
  title: string;
  description: string;
  iconName: string;
  themeVariant: 'DARK' | 'ACCENT';
  displayOrder: number;
  active: boolean;
}

export interface Program {
  id: number;
  title: string;
  slug: string;
  track: string;
  category: string;
  batchStatus: string;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  feeLabel: string;
  thumbnailUrl?: string;
  iconName?: string;
  displayOrder?: number;
  featured: boolean;
  archived: boolean;
}

export interface MediaAsset {
  id: number;
  title: string;
  category: string;
  categoryLabel?: string;
  captionTitle?: string;
  locationOrBatch?: string;
  showOnHome: boolean;
  displayOrder: number;
  storageType: 'LOCAL_UPLOAD' | 'GOOGLE_DRIVE';
  fileUrl: string;
  mimeType?: string;
  description?: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  caption?: string;
  captionTitle?: string;
  category: string;
  categoryLabel?: string;
  locationOrBatch?: string;
  imageUrl: string;
  fileUrl?: string;
  sortOrder: number;
  displayOrder?: number;
  showOnHome: boolean;
  active: boolean;
}

export interface Testimonial {
  id: number;
  quoteText: string;
  authorName?: string;
  preparationLabel: string;
  selectedProgram?: string;
  roleOrSelectionTag?: string;
  batchOrRank?: string;
  avatarUrl?: string;
  photoUrl?: string;
  rating: number;
  displayOrder: number;
  active: boolean;
  isActive?: boolean;
  createdAt?: string;
}

export interface Notice {
  id: number;
  title: string;
  slug: string;
  track?: string;
  category: string;
  authorName?: string;
  excerpt: string;
  contentHtml: string;
  thumbnailUrl?: string;
  attachmentUrl?: string;
  publishedAt: string;
  status: string;
}

export interface StudyResource {
  id: number;
  title: string;
  description: string;
  track: string;
  category: string;
  fileUrl: string;
  fileSizeLabel: string;
  storageType?: string;
  downloadCount?: number;
  active?: boolean;
}

export interface PracticeSetSummary {
  id: number;
  title: string;
  slug: string;
  weekNumber: number;
  track: string;
  category: string;
  description?: string;
  durationMinutes: number;
  questionPdfUrl?: string;
  answerPdfUrl?: string;
  publishAt: string;
  answerReleaseAt: string;
  answersUnlocked: boolean;
  questionCount: number;
}

export interface PracticeQuestion {
  id: number;
  questionOrder: number;
  questionType: string;
  questionText: string;
  imageUrl?: string;
  optionsJson?: string;
  correctOption?: string | null;
  modelAnswer?: string | null;
  explanation?: string | null;
}

export interface PracticeSetDetail {
  practiceSet: PracticeSetSummary;
  questions: PracticeQuestion[];
}

export interface Instructor {
  id: number;
  fullName: string;
  rankOrRole: string;
  bio?: string;
  photoUrl?: string;
  experienceYears: number;
}

export interface PublicHomeData {
  settings: SiteSettings;
  heroSlides: HeroSlide[];
  highlights: HighlightPillar[];
  programs: Program[];
  latestPracticeSet?: PracticeSetSummary;
  galleryHighlights: MediaAsset[];
  testimonials: Testimonial[];
  notices: Notice[];
}

export interface Inquiry {
  id: number;
  fullName: string;
  age?: number;
  phone: string;
  email?: string;
  district?: string;
  preferredTrack?: string;
  selectedProgram?: string;
  inquiryType: string;
  message?: string;
  status: string;
  adminNotes?: string;
  createdAt: string;
}

export interface DashboardStats {
  totalPrograms: number;
  activeBatches: number;
  publishedPracticeSets: number;
  totalInquiries: number;
  unreadInquiries: number;
  successStories: number;
  mediaFiles: number;
  recentInquiries: Inquiry[];
  recentUploads: MediaAsset[];
}
