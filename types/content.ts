export interface NavItem {
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface FeatureCard {
  title: string;
  label: string;
  description: string;
  image: ImageAsset;
}

export interface Testimonial {
  quote: string;
  name: string;
  handle: string;
  avatar: ImageAsset;
}

export interface ValueItem {
  label: string;
  icon: ImageAsset;
  extraIcon?: ImageAsset;
}
