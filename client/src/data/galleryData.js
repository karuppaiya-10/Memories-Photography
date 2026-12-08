// Static gallery data with local placeholder images
// These are placeholder images that would be replaced with actual photographs

export const galleryImages = [
  { id: 1, src: '/images/gallery/img-01.jpg', caption: 'Golden hour warmth', category: 'pre-wedding' },
  { id: 2, src: '/images/gallery/img-02.jpg', caption: 'Temple silhouettes', category: 'wedding' },
  { id: 3, src: '/images/gallery/img-03.jpg', caption: 'Devotion in stillness', category: 'traditional' },
  { id: 4, src: '/images/gallery/img-04.jpg', caption: 'Couple portraits', category: 'couples' },
  { id: 5, src: '/images/gallery/img-05.jpg', caption: 'Festival lights', category: 'events' },
  { id: 6, src: '/images/gallery/img-06.jpg', caption: 'Morning prayers', category: 'traditional' },
  { id: 7, src: '/images/gallery/img-07.jpg', caption: 'Laughter captured', category: 'couples' },
  { id: 8, src: '/images/gallery/img-08.jpg', caption: 'The garland exchange', category: 'wedding' },
  { id: 9, src: '/images/gallery/img-09.jpg', caption: 'Through the lens of time', category: 'portraits' },
  { id: 10, src: '/images/gallery/img-10.jpg', caption: 'Sacred thread ceremony', category: 'traditional' },
  { id: 11, src: '/images/gallery/img-11.jpg', caption: 'Reception celebration', category: 'events' },
  { id: 12, src: '/images/gallery/img-12.jpg', caption: 'Pre-wedding moments', category: 'pre-wedding' },
  { id: 13, src: '/images/gallery/img-13.jpg', caption: "The couple's laugh", category: 'couples' },
  { id: 14, src: '/images/gallery/img-14.jpg', caption: 'Golden hour portraits', category: 'portraits' },
  { id: 15, src: '/images/gallery/img-15.jpg', caption: 'The wedding mandap', category: 'wedding' },
  { id: 16, src: '/images/gallery/img-16.jpg', caption: 'Traditional dance', category: 'events' },
  { id: 17, src: '/images/gallery/img-01.jpg', caption: 'Silence between words', category: 'couples' },
  { id: 18, src: '/images/gallery/img-02.jpg', caption: 'Temple bells', category: 'traditional' },
  { id: 19, src: '/images/gallery/img-03.jpg', caption: 'The ring exchange', category: 'wedding' },
  { id: 20, src: '/images/gallery/img-04.jpg', caption: 'Candid moments', category: 'portraits' },
  { id: 21, src: '/images/gallery/img-05.jpg', caption: 'First dance', category: 'events' },
  { id: 22, src: '/images/gallery/img-06.jpg', caption: 'The veil', category: 'pre-wedding' },
  { id: 23, src: '/images/gallery/img-07.jpg', caption: 'Family gathering', category: 'traditional' },
  { id: 24, src: '/images/gallery/img-08.jpg', caption: 'The kiss', category: 'wedding' },
];

export const galleryCategories = [
  { id: 'all', label: 'All' },
  { id: 'wedding', label: 'Weddings' },
  { id: 'couples', label: 'Couples' },
  { id: 'events', label: 'Events' },
  { id: 'portraits', label: 'Portraits' },
  { id: 'traditional', label: 'Traditional' },
  { id: 'pre-wedding', label: 'Pre-Wedding' },
];

export const getFilteredImages = (category) => {
  if (category === 'all') return galleryImages;
  return galleryImages.filter(img => img.category === category);
};

export default galleryImages;
