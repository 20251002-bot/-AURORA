// script.js — AURORA 極光音響 統一互動腳本

document.addEventListener('DOMContentLoaded', () => {
  // ========== 1. 圖片輪播 (首頁) ==========
  const track = document.getElementById('carouselTrack');
  if (track) {
    const slides = track.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentIndex = 0;
    const totalSlides = slides.length;

    function updateCarousel() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % totalSlides;
      updateCarousel();
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
      updateCarousel();
    }

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    let autoInterval = setInterval(nextSlide, 6000);
    const carouselContainer = document.querySelector('.carousel');
    carouselContainer.addEventListener('mouseenter', () => clearInterval(autoInterval));
    carouselContainer.addEventListener('mouseleave', () => {
      autoInterval = setInterval(nextSlide, 6000);
    });
  }

  // ========== 2. 統一風格優惠彈窗 ==========
  if (!document.getElementById('offerModal')) {
    const modal = document.createElement('div');
    modal.id = 'offerModal';
    modal.style.cssText = `
      display: none;
      position: fixed;
      top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(7, 7, 15, 0.85);
      backdrop-filter: blur(8px);
      align-items: center;
      justify-content: center;
      z-index: 1000;
    `;
    modal.innerHTML = `
      <div style="
        background: #12121f;
        border: 1px solid #00e5c0;
        border-radius: 24px;
        padding: 40px 30px;
        text-align: center;
        max-width: 420px;
        width: 90%;
        box-shadow: 0 10px 50px rgba(0, 229, 192, 0.25);
        position: relative;
      ">
        <span id="closeModal" style="
          position: absolute;
          top: 16px; right: 20px;
          font-size: 1.8rem;
          cursor: pointer;
          color: #9a9ab0;
        ">&times;</span>
        <span class="tag">EXCLUSIVE OFFER</span>
        <h2 class="section-title" style="font-size: 1.8rem; margin-bottom: 12px;">專屬 88 折禮遇</h2>
        <p style="color: #9a9ab0; margin-bottom: 24px; font-size: 0.95rem;">
          結帳時輸入折扣碼 <strong style="color: #00e5c0; border: 1px dashed #00e5c0; padding: 2px 8px; border-radius: 6px;">AURORA88</strong><br><br>
          全系列耳機與音響享 88 折優惠！
        </p>
        <button id="modalBtn" class="btn" style="width: 100%;">複製折扣碼並前往選購</button>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('closeModal').addEventListener('click', () => {
      modal.style.display = 'none';
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.style.display = 'none';
    });
    document.getElementById('modalBtn').addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText('AURORA88').catch(() => {});
      }
      modal.style.display = 'none';
      const toast = document.getElementById('toast');
      if (toast) {
        toast.textContent = '已複製優惠碼：AURORA88（結帳享 88 折）';
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2800);
      }
      if (!window.location.pathname.endsWith('products.html')) {
        window.location.href = 'products.html';
      }
    });
  }

  const offerBtn = document.getElementById('offerBtn');
  if (offerBtn) {
    offerBtn.addEventListener('click', () => {
      document.getElementById('offerModal').style.display = 'flex';
    });
  }

  const offerTriggers = document.querySelectorAll('.offer-trigger');
  offerTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('offerModal').style.display = 'flex';
    });
  });

  // ========== 3. 聯絡表單驗證與送出 ==========
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const feedback = document.getElementById('formFeedback');

      if (name && email && message) {
        feedback.textContent = `✅ 感謝您，${name}！我們已收到您的訊息，專員將盡快與您聯繫。`;
        feedback.style.color = '#00e5c0';
        contactForm.reset();
      } else {
        feedback.textContent = '⚠️ 請填寫所有必填欄位。';
        feedback.style.color = '#ff5c8a';
      }
    });
  }
});
