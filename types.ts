export interface NavItem {
  label: string;
  href: string;
}

export interface NewsItem {
  id: number;
  title: string;
  date: string;
  imageUrl: string;
  category?: string;
}

export interface VideoItem {
  id: number;
  title: string;
  duration?: string;
  thumbnailUrl: string;
}

export interface QuickLink {
  title: string;
  description: string;
  iconType: 'ticket' | 'instagram' | 'map';
  bgGradient: string;
}