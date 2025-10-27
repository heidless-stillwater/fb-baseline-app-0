export type NewsArticle = {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  imageId: string;
};

export type TourDate = {
  id: string;
  date: string;
  city: string;
  venue: string;
  status: 'On Sale' | 'Sold Out' | 'Cancelled';
};

export type Album = {
  id: string;
  title: string;
  releaseYear: number;
  imageId: string;
  tracks: string[];
};

export type GalleryImage = {
  id: string;
  description: string;
  imageId: string;
};

export type ForumThread = {
  id: string;
  title: string;
  author: string;
  replies: number;
  lastPost: string;
};
