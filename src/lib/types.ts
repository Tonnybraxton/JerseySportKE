export interface Product {
  id: string;
  slug: string;
  name: string;
  team: string;
  price: number;
  originalPrice?: number;
  image: string;
  hoverImage?: string;
  category: string;
  sizes: string[];
  stock: Record<string, number>;
  badge?: string;
  description: string;
  isPreOrder?: boolean;
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeTeamLogo: string;
  awayTeamLogo: string;
  competition: string;
  date: string;
  venue: string;
  status: "upcoming" | "live" | "completed";
  homeScore?: number;
  awayScore?: number;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  product?: string;
  avatar: string;
}

export interface Category {
  name: string;
  slug: string;
  image: string;
}
