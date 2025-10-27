import type { NewsArticle, TourDate, Album, GalleryImage, ForumThread } from './definitions';

export const newsArticles: NewsArticle[] = [
  {
    id: '1',
    title: 'New Box Set "This is Radio Clash" Announced',
    date: '2024-07-20',
    excerpt: 'A comprehensive new box set covering the middle period of the band is set to be released this fall, featuring unreleased tracks and alternate takes.',
    imageId: 'news-1',
  },
  {
    id: '2',
    title: 'London Calling: 45th Anniversary Exhibition',
    date: '2024-06-15',
    excerpt: 'The Museum of London will host a special exhibition to celebrate the 45th anniversary of the iconic album "London Calling".',
    imageId: 'news-2',
  },
  {
    id: '3',
    title: 'Documentary on Joe Strummer in the Works',
    date: '2024-05-30',
    excerpt: 'A new feature-length documentary focusing on the life and legacy of Joe Strummer has been announced by director Julien Temple.',
    imageId: 'news-3',
  },
];

export const tourDates: TourDate[] = [
  { id: '1', date: '2024-09-01', city: 'London, UK', venue: 'The Roundhouse', status: 'Sold Out' },
  { id: '2', date: '2024-09-05', city: 'Manchester, UK', venue: 'O2 Apollo', status: 'Sold Out' },
  { id: '3', date: '2024-09-10', city: 'New York, NY', venue: 'Beacon Theatre', status: 'On Sale' },
  { id: '4', date: '2024-09-15', city: 'Los Angeles, CA', venue: 'The Wiltern', status: 'On Sale' },
];

export const albums: Album[] = [
  { id: '1', title: 'The Clash', releaseYear: 1977, imageId: 'album-1', tracks: ['Janie Jones', 'Remote Control'] },
  { id: '2', title: 'Give \'Em Enough Rope', releaseYear: 1978, imageId: 'album-2', tracks: ['Safe European Home', 'Tommy Gun'] },
  { id: '3', title: 'London Calling', releaseYear: 1979, imageId: 'album-3', tracks: ['London Calling', 'Train in Vain'] },
  { id: '4', title: 'Sandinista!', releaseYear: 1980, imageId: 'album-4', tracks: ['The Magnificent Seven', 'Police on My Back'] },
  { id: '5', title: 'Combat Rock', releaseYear: 1982, imageId: 'album-5', tracks: ['Should I Stay or Should I Go', 'Rock the Casbah'] },
  { id: '6', title: 'Cut the Crap', releaseYear: 1985, imageId: 'album-6', tracks: ['This Is England', 'Dirty Punk'] },
];

export const galleryImages: GalleryImage[] = [
  { id: '1', description: 'The band in London, 1978', imageId: 'gallery-1' },
  { id: '2', description: 'Live at the Rainbow Theatre, 1977', imageId: 'gallery-2' },
  { id: '3', description: 'Posing in an alleyway', imageId: 'gallery-3' },
  { id: '4', description: 'Joe Strummer on the mic', imageId: 'gallery-4' },
  { id: '5', description: 'Mick Jones shredding', imageId: 'gallery-5' },
  { id: '6', description: 'Paul Simonon and his iconic bass', imageId: 'gallery-6' },
  { id: '7', description: 'Topper Headon behind the kit', imageId: 'gallery-7' },
  { id: '8', description: 'The iconic Clash logo stencil', imageId: 'gallery-8' },
];

export const forumThreads: ForumThread[] = [
  { id: '1', title: 'Favorite track from London Calling?', author: 'StrummerFan', replies: 42, lastPost: '2 hours ago' },
  { id: '2', title: 'Best live performance video?', author: 'CasbahRocker', replies: 18, lastPost: '5 hours ago' },
  { id: '3', title: 'Sandinista! - Overrated or Underrated?', author: 'Magnificent7', replies: 102, lastPost: '1 day ago' },
  { id: '4', title: 'Looking for rare B-sides', author: 'CollectorClash', replies: 8, lastPost: '2 days ago' },
  { id: '5', title: 'Thoughts on "Cut the Crap"?', author: 'EnglandDreamer', replies: 65, lastPost: '3 days ago' },
];
