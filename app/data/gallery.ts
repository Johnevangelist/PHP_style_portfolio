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
  { id: 2, src: "/gallery/gallery-1.jpg", alt: "Viva-Voce Presentation with Committee", category: "Academic" },
  { id: 3, src: "/gallery/gallery-2.jpg", alt: "Viva-Voce Defence Ceremony", category: "Academic" },
  { id: 4, src: "/gallery/gallery-3.jpg", alt: "Graduation Ceremony", category: "Graduation" },
  { id: 5, src: "/gallery/gallery-4.jpg", alt: "Graduation Ceremony", category: "Graduation" },
  { id: 6, src: "/gallery/gallery-5.jpg", alt: "With Students and Colleagues", category: "Academic" },
];
