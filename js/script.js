// ==========================================
// 1. Logika Loading Screen (Wajib jalan pertama)
// ==========================================
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader-wrapper');
    if (loader) {
        loader.classList.add('fade-out');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }
});

// Safety Net: Loader hilang otomatis setelah 3 detik jika ada file yang nyangkut
setTimeout(() => {
    const loader = document.querySelector('.loader-wrapper');
    if (loader && loader.style.display !== 'none') {
        loader.classList.add('fade-out');
        setTimeout(() => { loader.style.display = 'none'; }, 500);
    }
}, 3000);

// ==========================================
// 2. Data & Rendering Portofolio (karya.html)
// ==========================================
const portfolioData = [
  {
    id: 1,
    title: "AYE BOUQUET",
    description: "Proyek ini saya garap beberapa bulan lalu,dan telah di gunakan oleh UMKM tersebut. https://ayebouquet.web.id/",
    image: "images/proyek1.jpg" // Pastikan file gambar ada di folder 'images'
  },
  {
    id: 2,
    title: "Sistem Antrian",
    description: "Sistem Antrian ini saya buat untuk di gunakan di pengadilan Agama Tanjungpinang,dan telah berjalan hingga sekarang.",
    image: "images/proyek2.jpg" 
  }
  // Tambahkan { } baru di sini untuk menambah proyek lagi
];

const container = document.querySelector('.grid-container');

if (container) {
  container.innerHTML = ''; 
  portfolioData.forEach((item, index) => {
    const card = document.createElement('div');
    card.classList.add('card', 'animate-on-scroll');
    card.style.transitionDelay = `${index * 0.15}s`;

    card.innerHTML = `
      <div class="card-image">
        <img src="${item.image}" alt="${item.title}">
      </div>
      <div class="card-content">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

// ==========================================
// 3. Intersection Observer (Animasi Scroll)
// ==========================================
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      // Kita unobserve agar animasi hanya berjalan sekali saat di-scroll
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Mengamati semua elemen dengan class animate-on-scroll
document.querySelectorAll('.animate-on-scroll').forEach((el) => {
  observer.observe(el);
});

