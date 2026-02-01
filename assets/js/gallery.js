// Gallery functionality with lightbox
document.addEventListener('DOMContentLoaded', function() {
    // Gallery data
    const galleryItems = [
        { src: '/assets/images/team-1.jpeg', category: 'training', caption: '' },
        { src: '/assets/images/team-2.jpeg', category: 'matches', caption: '' },
        { src: '/assets/images/team-4.jpeg', category: 'events', caption: '' },
        { src: '/assets/images/team-5.jpeg', category: 'matches', caption: '' },
        { src: '/assets/images/team-6.jpeg', category: 'training', caption: '' },
        { src: '/assets/images/team-7.jpeg', category: 'events', caption: '' },
        { src: '/assets/images/team-8.jpeg', category: 'matches', caption: '' },
        { src: '/assets/images/team-9.jpeg', category: 'training', caption: '' },
        { src: '/assets/images/team-10.jpeg', category: 'events', caption: '' },
        { src: '/assets/images/img-1.jpeg', category: 'events', caption: '' },
        { src: '/assets/images/img-2.jpeg', category: 'events', caption: '' },
        { src: '/assets/images/img-3.jpeg', category: 'events', caption: '' },
    ];
    
    const galleryGrid = document.querySelector('.gallery-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    let currentFilter = 'all';
    let currentIndex = 0;
    let filteredItems = [];
    
    // Initialize gallery
    function initGallery() {
        renderGalleryItems();
        setupEventListeners();
    }
    
    // Render gallery items based on current filter
    function renderGalleryItems() {
        if (!galleryGrid) return;
        
        galleryGrid.innerHTML = '';
        
        // Filter items
        filteredItems = currentFilter === 'all' 
            ? galleryItems 
            : galleryItems.filter(item => item.category === currentFilter);
        
        // Create gallery items
        filteredItems.forEach((item, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.dataset.index = index;
            galleryItem.dataset.category = item.category;
            
            galleryItem.innerHTML = `
                <img src="${item.src}" alt="${item.caption}">
                <div class="gallery-overlay">
                    <i class="fas fa-search-plus"></i>
                </div>
            `;
            
            galleryGrid.appendChild(galleryItem);
        });
        
        // Add click events to new gallery items
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                openLightbox(index);
            });
        });
    }
    
    // Setup event listeners
    function setupEventListeners() {
        // Filter buttons
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Update filter and re-render
                currentFilter = this.dataset.filter;
                renderGalleryItems();
            });
        });
        
        // Lightbox controls
        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }
        
        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', showPrevImage);
        }
        
        if (lightboxNext) {
            lightboxNext.addEventListener('click', showNextImage);
        }
        
        // Close lightbox when clicking outside the image
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (!lightbox.classList.contains('active')) return;
            
            switch(e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowLeft':
                    showPrevImage();
                    break;
                case 'ArrowRight':
                    showNextImage();
                    break;
            }
        });
    }
    
    // Open lightbox with specific image
    function openLightbox(index) {
        if (index < 0 || index >= filteredItems.length) return;
        
        currentIndex = index;
        const item = filteredItems[currentIndex];
        
        lightboxImg.src = item.src;
        lightboxImg.alt = item.caption;
        lightboxCaption.textContent = item.caption;
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Close lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Show previous image in lightbox
    function showPrevImage() {
        currentIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
        const item = filteredItems[currentIndex];
        
        lightboxImg.src = item.src;
        lightboxImg.alt = item.caption;
        lightboxCaption.textContent = item.caption;
    }
    
    // Show next image in lightbox
    function showNextImage() {
        currentIndex = (currentIndex + 1) % filteredItems.length;
        const item = filteredItems[currentIndex];
        
        lightboxImg.src = item.src;
        lightboxImg.alt = item.caption;
        lightboxCaption.textContent = item.caption;
    }
    
    // Initialize gallery if on gallery page
    if (galleryGrid) {
        initGallery();
        
        // Update gallery when language changes
        window.addEventListener('languageChanged', function() {
            // Update captions based on language
            galleryItems.forEach((item, index) => {
                if (window.i18n) {
                    const key = `gallery.photo${index + 1}`;
                    const translatedCaption = window.i18n.translate(key);
                    if (translatedCaption && translatedCaption !== key) {
                        item.caption = translatedCaption;
                    }
                }
            });
            
            // Update lightbox caption if open
            if (lightbox.classList.contains('active')) {
                lightboxCaption.textContent = filteredItems[currentIndex].caption;
            }
        });
    }
});

//video play functionality

document.querySelectorAll('.video-wrapper').forEach(wrapper => {
  const video = wrapper.querySelector('video');
  const playBtn = wrapper.querySelector('.custom-play');

  playBtn.addEventListener('click', () => {
    video.controls = true;
    video.play();
    playBtn.style.display = 'none';
  });

  video.addEventListener('pause', () => {
    playBtn.style.display = 'flex';
  });
});

//video light box
const videoBoxes = document.querySelectorAll('.video-thumbnail');
const videoLightbox = document.getElementById('videolightbox');
const videoPlayer = document.getElementById('videolightbox-video');
const closeBtn = document.querySelector('.videolightbox-close');

// Open modal
videoBoxes.forEach(box => {
    box.addEventListener('click', () => {
        const videoSrc = box.dataset.video;

        videoPlayer.src = videoSrc;
        videoLightbox.classList.add('active');
        document.body.style.overflow = 'hidden';

        videoPlayer.play();
    });
});

// Close modal
function closeVideoModal() {
    videoLightbox.classList.remove('active');
    videoPlayer.pause();
    videoPlayer.currentTime = 0;
    videoPlayer.src = '';
    document.body.style.overflow = 'auto';
}

closeBtn.addEventListener('click', closeVideoModal);

// Close when clicking background
videoLightbox.addEventListener('click', e => {
    if (e.target === videoLightbox) closeVideoModal();
});

// ESC key close
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && videoLightbox.classList.contains('active')) {
        closeVideoModal();
    }
});

//video thumbnails
document.querySelectorAll('.video-thumbnail').forEach(thumbnail => {
    const videoSrc = thumbnail.dataset.video;
    const img = thumbnail.querySelector('img');

    const video = document.createElement('video');
    video.src = videoSrc;
    video.preload = 'metadata';
    video.muted = true;

    video.addEventListener('loadedmetadata', () => {
        // pick a random second within video duration
        const randomTime = Math.random() * video.duration;
        video.currentTime = randomTime;
    });

    video.addEventListener('seeked', () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        img.src = canvas.toDataURL(); // set random frame as thumbnail
    });

    // Play lightbox on click
    thumbnail.addEventListener('click', () => {
        openVideoLightbox(videoSrc);
    });
});

// Example function to open your videolightbox
function openVideoLightbox(src) {
    const lightbox = document.querySelector('.videolightbox');
    const video = lightbox.querySelector('video');

    video.src = src;
    video.play();
    lightbox.classList.add('active');
}