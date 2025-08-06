const slider = document.querySelector('.slider');
const dots = document.querySelectorAll('.dot');
const homeButton = document.querySelector('#home'); // Navbar'daki Home butonunun ID'si

let currentSlide = 0;
let isScrolling = false; // Kaydırma sırasında çift kaymayı önlemek için

function goToSlide(slideIndex) {
  if (slideIndex < 0 || slideIndex >= dots.length) return; // İlk ve son slide sınırlarını korur

  slider.style.transform = `translateY(-${slideIndex * 100}vh)`;
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === slideIndex);
  });

  currentSlide = slideIndex;

  // Üçüncü slide'a ulaşıldığında noktaların kaybolmasını sağlar
  document.querySelector('.pagination').style.opacity = slideIndex === dots.length - 1 ? '0' : '1';
}

document.addEventListener('wheel', (event) => {
  if (isScrolling) return; // Çift kaymayı engelle

  isScrolling = true;

  if (event.deltaY > 0) {
    // Aşağı kaydırma
    goToSlide(currentSlide + 1);
  } else {
    // Yukarı kaydırma
    goToSlide(currentSlide - 1);
  }

  setTimeout(() => {
    isScrolling = false; // Kısa bir gecikme ile yeni kaydırmayı etkinleştir
  }, 800); // CSS geçiş süresiyle senkronize
});

// Dots ile manuel kontrol
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => goToSlide(index));
});

// Navbar Home butonuna tıklayınca 1. slide'a dön
homeButton.addEventListener('click', () => {
  goToSlide(0); // 1. slide
});




const slider2 = document.querySelector('.slider-yorum');
const slides = document.querySelectorAll('.slide-yorum');
const nextButton = document.querySelector('.next');
const prevButton = document.querySelector('.prev');
let currentIndex = 0;
const slideWidth = slides[0].clientWidth;

// Slider'ı güncelleme 
// Slider'ı güncelleme 
function updateSlider() {
  const slideWidth = slides[0].clientWidth; // Her seferinde güncel genişliği al
  slider2.style.marginLeft = -currentIndex * slideWidth + 'px';
}

// Ekran boyutu değişirse yeniden hesapla
window.addEventListener('resize', updateSlider);

// Sayfa yüklenince de ilk konumu ayarla
window.addEventListener('load', updateSlider);


// İleri butonu
nextButton.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlider();
});

// Geri butonu
prevButton.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlider();
});

// Sayfa yüklendiğinde slider'ı doğru konumlandırma
updateSlider();



  // JavaScript başlatma
  document.addEventListener('DOMContentLoaded', function () {
   

    // Elemanları seç
    const alertBox = document.getElementById('custom-alert');
    const closeButton = document.getElementById('close-alert-button');

    // Tamam butonuna tıklanma olayını ekle
    closeButton.addEventListener('click', function () {
      alertBox.classList.add('hidden'); // Uyarıyı gizle
     
    });
  });