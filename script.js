const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
let photos = [];
let activePhoto = 0;

async function loadPhotos() {
  try {
    const response = await fetch('photos.json');
    if (!response.ok) throw new Error(`Could not load photos.json (${response.status})`);
    photos = await response.json();
    galleryGrid.innerHTML = '';
    photos.forEach((photo, index) => {
      const card = document.createElement('article');
      card.className = 'photo-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Open ${photo.title}`);
      const image = document.createElement('img');
      image.src = photo.image;
      image.alt = photo.title;
      image.loading = 'lazy';
      const title = document.createElement('h3');
      title.textContent = photo.title;
      const description = document.createElement('p');
      description.textContent = photo.description;
      card.append(image, title, description);
      card.addEventListener('click', () => openLightbox(index));
      card.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openLightbox(index); }
      });
      galleryGrid.appendChild(card);
    });
  } catch (error) {
    galleryGrid.innerHTML = '<p class="status">Sorry, the gallery could not load. Please check that photos.json and the photos folder are uploaded.</p>';
    console.error(error);
  }
}
function openLightbox(index) {
  activePhoto = index;
  const photo = photos[activePhoto];
  lightboxImage.src = photo.image;
  lightboxImage.alt = photo.title;
  lightboxCaption.textContent = `${photo.title} — ${photo.description}`;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
}
function movePhoto(direction) { openLightbox((activePhoto + direction + photos.length) % photos.length); }
document.getElementById('closeLightbox').addEventListener('click', closeLightbox);
document.getElementById('previousPhoto').addEventListener('click', () => movePhoto(-1));
document.getElementById('nextPhoto').addEventListener('click', () => movePhoto(1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') movePhoto(-1);
  if (event.key === 'ArrowRight') movePhoto(1);
});
loadPhotos();
