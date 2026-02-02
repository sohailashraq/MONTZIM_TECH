export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
  features?: string[];
  telegramLink: string;
  instagramLink: string;
  isFeatured?: boolean;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  iconName: string;
  telegramLink: string;
}

export enum Category {
  HEADPHONES = "headphones",
  POWERBANKS = "powerbanks",
  CHARGERS = "chargers",
  CASES = "cases",
  SCREEN_GLASS = "screen-glass",
  STORAGE = "storage",
  CABLES = "cables",
  COOLING = "cooling",
  CAR_ACCESSORIES = "car-accessories",
  SMARTWATCH = "smartwatches",
  GAMING = "gaming",
  AUDIO_PLAYERS = "audio-players",
  HOME_APPLIANCES = "home-appliances",
  LIFESTYLE = "lifestyle"
}