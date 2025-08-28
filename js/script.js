// Lightbox for gallery
document.addEventListener('click', function(e){
  const link = e.target.closest('a.lightbox');
  if(!link) return;
  e.preventDefault();
  const src = link.getAttribute('href');
  const img = document.getElementById('lightboxImg');
  if(!img) return;
  img.src = src;
  const modalEl = document.getElementById('lightboxModal');
  if(!modalEl) return;
  const modal = new bootstrap.Modal(modalEl);
  modal.show();
});
