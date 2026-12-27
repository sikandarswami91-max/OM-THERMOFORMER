export enum PageRoute {
  HOME = 'home',
  ABOUT = 'about-us',
  PRODUCTS = 'products',
  MACHINERY = 'machinery',
  DIE_MANUFACTURING = 'die-manufacturing',
  PACKAGING_SOLUTIONS = 'packaging-solutions',
  INFRASTRUCTURE = 'infrastructure',
  GALLERY = 'gallery',
  VIDEO_SHOWCASE = 'video-showcase',
  CONTACT = 'contact-us',
}

export type EnquiryType =
  | 'Product Enquiry'
  | 'Machinery Enquiry'
  | 'General Enquiry';

export type EnquiryCategory =
  | 'packaging'
  | 'machinery'
  | 'raw-materials'
  | 'custom-dies'
  | 'general'
  | '';

export interface EnquiryPrefill {
  category?: EnquiryCategory;
  enquiryType?: EnquiryType;
  product?: string;
  selectedProduct?: string;
  selectedMachinery?: string;
}

export interface CatalogueItem {
  id: string;
  name: string;
  category: 'packaging' | 'machinery' | 'dies';
  categoryLabel: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  enquiryCategory: EnquiryCategory;
  enquiryLabel: string;
  highlights?: string[];
}

export interface MachineryItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  ctaLabel: string;
  enquiryCategory: EnquiryCategory;
}

export interface RawMaterialItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  applications: string;
  ctaLabel: string;
  image: string;
}

export interface PackagingSolutionItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  image: string;
}

export interface InfrastructureItem {
  id: string;
  title: string;
  description: string;
  image: string;
  wide?: boolean;
}

export type GalleryCategory = 'all' | 'machinery' | 'products' | 'packaging' | 'reference';

export interface GalleryItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  shortLabel: string;
  image: string;
}

export interface VideoItem {
  id: string;
  title: string;
  group: 'machinery' | 'process' | 'product';
  categoryLabel: string;
  shortLabel: string;
  duration: string;
  summary: string;
  poster: string;
}

export interface EnquirySubmission {
  id: string;
  submittedAt: string;
  fullName: string;
  companyName: string;
  mobile: string;
  email: string;
  category: EnquiryCategory;
  enquiryType?: EnquiryType;
  selectedProduct?: string;
  selectedMachinery?: string;
  product: string;
  quantity: string;
  message: string;
}
