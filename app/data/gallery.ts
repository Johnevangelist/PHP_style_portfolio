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
  { id: 7, src: "/gallery/gallery-6.jpg", alt: "Group Photo with Students and Colleagues", category: "Academic" },
  { id: 8, src: "/gallery/gallery-7.jpg", alt: "Group Photo with Research Students", category: "Academic" },
  { id: 9, src: "/gallery/gallery-8.jpg", alt: "Graduation Ceremony with Student", category: "Graduation" },
  { id: 10, src: "/gallery/gallery-9.jpg", alt: "Graduation Ceremony with Students", category: "Graduation" },
  { id: 11, src: "/gallery/gallery-10.jpg", alt: "Award Ceremony Recognition", category: "Awards" },
  { id: 12, src: "/gallery/gallery-11.jpg", alt: "Convocation Ceremony 2024", category: "Graduation" },
  { id: 13, src: "/gallery/gallery-12.jpg", alt: "AI and Machine Learning Book Cover", category: "Publications" },
  { id: 14, src: "/gallery/gallery-13.jpg", alt: "Data Structures and Algorithms Book Cover", category: "Publications" },
  { id: 15, src: "/gallery/gallery-14.jpg", alt: "Graduation Day Class of 2025", category: "Graduation" },
  { id: 16, src: "/gallery/gallery-15.jpg", alt: "With Student at Graduation Ceremony", category: "Graduation" },
];
