export interface GalleryPhoto {
  id: number;
  src: string;
  alt: string;
  category?: string;
}

// Add your photos here — replace the src values with your actual image paths.
// Example: src: '/gallery/photo1.jpg' after placing photos in the /public/gallery/ folder.
export const galleryPhotos: GalleryPhoto[] = [
  { id: 1, src: "/aparna-profile.png", alt: "Dr. Aparna Gullapelly", category: "Profile" },
];
