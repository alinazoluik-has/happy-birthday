const openButton = document.getElementById('openButton');
const envelope = document.getElementById('envelope');

const intro = document.getElementById('intro');
const letterScreen = document.getElementById('letterScreen');

openButton.addEventListener('click', function() {

    // Открываем конверт
    envelope.classList.add('open');

    openButton.textContent = 'Письмо открывается...';
    openButton.disabled = true;

    // Ждём завершения анимации
    setTimeout(function() {

        // Плавно скрываем первый экран
        intro.style.transition = 'opacity 0.8s ease';
        intro.style.opacity = '0';

        setTimeout(function() {

            intro.style.display = 'none';

            // Показываем открытку
            letterScreen.classList.add('show');

            window.scrollTo({
                top: 0,
                behavior: 'instant'
            });

        }, 800);

    }, 1400);

});
// ГАЛЕРЕЯ ФОТОГРАФИЙ

const photos = document.querySelectorAll('.photo-card img');

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');

const lightboxClose = document.getElementById('lightboxClose');
const prevPhoto = document.getElementById('prevPhoto');
const nextPhoto = document.getElementById('nextPhoto');
const photoCounter = document.getElementById('photoCounter');

let currentPhotoIndex = 0;

// Показываем фотографию

function showPhoto(index) {

    currentPhotoIndex = index;

    lightboxImage.src = photos[index].src;

    photoCounter.textContent =
        (index + 1) + ' / ' + photos.length;

}

// Открываем фотографию

photos.forEach(function(photo, index) {

    photo.addEventListener('click', function() {

        showPhoto(index);

        lightbox.classList.add('active');

    });

});

// Следующая фотография

nextPhoto.addEventListener('click', function() {

    let nextIndex = (currentPhotoIndex + 1) % photos.length;

    showPhoto(nextIndex);

});

// Предыдущая фотография

prevPhoto.addEventListener('click', function() {

    let prevIndex =
        (currentPhotoIndex - 1 + photos.length) % photos.length;

    showPhoto(prevIndex);

});

// Закрытие окна

function closeLightbox() {

    lightbox.classList.remove('active');

}

lightboxClose.addEventListener('click', closeLightbox);

// Закрытие по фону

lightbox.addEventListener('click', function(event) {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

// Управление клавиатурой

document.addEventListener('keydown', function(event) {

    if (!lightbox.classList.contains('active')) {
        return;
    }

    if (event.key === 'Escape') {
        closeLightbox();
    }

    if (event.key === 'ArrowRight') {
        nextPhoto.click();
    }

    if (event.key === 'ArrowLeft') {
        prevPhoto.click();
    }

});

// Открытие фотографии

photos.forEach(function(photo) {

    photo.addEventListener('click', function() {

        lightboxImage.src = photo.src;

        lightbox.classList.add('active');

    });

});

// Закрытие по крестику

lightboxClose.addEventListener('click', function() {

    lightbox.classList.remove('active');

});

// Закрытие по нажатию на фон

lightbox.addEventListener('click', function(event) {

    if (event.target === lightbox) {
        lightbox.classList.remove('active');
    }

});

// Закрытие клавишей Escape

document.addEventListener('keydown', function(event) {

    if (event.key === 'Escape') {
        lightbox.classList.remove('active');
    }

});