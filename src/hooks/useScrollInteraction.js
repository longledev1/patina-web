import { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollToPlugin);

export function useScrollInteraction() {
  const [headerTheme, setHeaderTheme] = useState('transparent');

  // Cập nhật theme của Header theo vị trí section đang xem
  useEffect(() => {
    const handleScrollTheme = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;
      const atelierEl = document.getElementById('atelier-section');

      if (scrollY < heroHeight * 0.6) {
        setHeaderTheme('transparent');
      } else if (atelierEl && scrollY >= atelierEl.offsetTop - 80) {
        setHeaderTheme('dark');
      } else {
        setHeaderTheme('light');
      }
    };

    window.addEventListener('scroll', handleScrollTheme, { passive: true });
    handleScrollTheme();
    return () => window.removeEventListener('scroll', handleScrollTheme);
  }, []);

  // GSAP 1-Wheel Push-Up từ Hero xuống Section 02, sau đó cuộn bình thường
  useEffect(() => {
    let isAnimating = false;

    const handleWheel = (e) => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;

      // 1. Khi đang ở Hero (gần đỉnh) và người dùng lăn chuột xuống:
      // GSAP kích hoạt đẩy Section 02 lên lấp đầy toàn màn hình ngay tức thì!
      if (scrollY < heroHeight * 0.35 && e.deltaY > 10 && !isAnimating) {
        e.preventDefault();
        isAnimating = true;

        gsap.to(window, {
          scrollTo: { y: heroHeight, autoKill: false },
          duration: 0.85,
          ease: 'power3.inOut',
          onComplete: () => {
            isAnimating = false;
          },
        });
      }
      // 2. Khi đang ở đỉnh Section 02 và người dùng lăn chuột ngược lên để về lại Hero:
      else if (scrollY > 50 && scrollY <= heroHeight + 50 && e.deltaY < -10 && !isAnimating) {
        e.preventDefault();
        isAnimating = true;

        gsap.to(window, {
          scrollTo: { y: 0, autoKill: false },
          duration: 0.85,
          ease: 'power3.inOut',
          onComplete: () => {
            isAnimating = false;
          },
        });
      }
      // 3. Từ Section 02 trở đi: Hoàn toàn không can thiệp, cuộn tự do bình thường 100%!
    };

    let touchStartY = 0;
    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;
      const deltaY = touchStartY - e.touches[0].clientY;

      if (scrollY < heroHeight * 0.35 && deltaY > 20 && !isAnimating) {
        e.preventDefault();
        isAnimating = true;

        gsap.to(window, {
          scrollTo: { y: heroHeight, autoKill: false },
          duration: 0.85,
          ease: 'power3.inOut',
          onComplete: () => {
            isAnimating = false;
          },
        });
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  const scrollToContent = () => {
    gsap.to(window, {
      scrollTo: { y: window.innerHeight, autoKill: false },
      duration: 0.85,
      ease: 'power3.inOut',
    });
  };

  const scrollToTop = () => {
    gsap.to(window, {
      scrollTo: { y: 0, autoKill: false },
      duration: 0.85,
      ease: 'power3.inOut',
    });
  };

  return {
    headerTheme,
    scrollToContent,
    scrollToTop,
  };
}
