(function () {
  const btn = document.getElementById('backToTop');
  const showAfter = 500; // px

  // Pastikan tombol awalnya tersembunyi (kelas hidden)
  btn.classList.add('hidden');

  // Tampilkan tombol jika scrollY > showAfter, sembunyikan jika <= showAfter
  function handleScroll() {
    if (window.scrollY > showAfter) {
      btn.classList.add('show');
      btn.classList.remove('hidden');
    } else {
      btn.classList.add('hidden');
      btn.classList.remove('show');
    }
  }

  // Smooth scroll ke atas saat tombol diklik
  function scrollToTop(event) {
    event.preventDefault();
    // Menggunakan behavior: 'smooth' untuk transisi yang mulus
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Setelah scroll selesai (asumsi), kembalikan fokus ke header untuk aksesibilitas
    document.querySelector('.site-header')?.focus?.();
  }

  // Event listeners
  window.addEventListener('scroll', handleScroll, { passive: true });
  btn.addEventListener('click', scrollToTop);

  // Untuk keyboard accessibility: Enter / Space juga memicu click
  btn.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      btn.click();
    }
  });

  // Inisialisasi panggilan pertama (mis. bila halaman dibuka sudah di bawah 500px)
  handleScroll();
})();