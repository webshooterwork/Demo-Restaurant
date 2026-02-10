import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const cursorRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    /* DETECT TOUCH DEVICE */
    const isTouchDevice = () => {
      return (
        (typeof window !== "undefined" &&
          ("ontouchstart" in window ||
            navigator.maxTouchPoints > 0 ||
            navigator.msMaxTouchPoints > 0)) ||
        window.matchMedia("(hover: none)").matches
      );
    };

    const isTouch = isTouchDevice();

    /* HIDE CURSOR ON MOBILE */
    const cursor = cursorRef.current;
    if (cursor && isTouch) {
      cursor.style.display = "none";
      return () => {};
    }

    /* ---------------- CURSOR (SMOOTH & SLOW) - DESKTOP ONLY ---------------- */
const handleMouseMove = (e) => {
  if (!cursor) return;
  let mouseX = e.clientX;
  let mouseY = e.clientY;

  gsap.to(cursor, {
    x: mouseX,
    y: mouseY,
    duration: 0.6,
    ease: "power3.out",
  });
};

window.addEventListener("mousemove", handleMouseMove);

    /* MAGNETIC ELEMENTS (DESKTOP ONLY) */
    const magneticEls = document.querySelectorAll(".magnetic");

    magneticEls.forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;

        gsap.to(el, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.3,
          ease: "power3.out",
        });
      });

      el.addEventListener("mouseleave", () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.4 });
      });
    });

    /* PREMIUM BUTTON HOVER ANIMATION (DESKTOP ONLY) */
    gsap.utils.toArray(".premium-btn").forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        gsap.to(btn, { scale: 1.05, duration: 0.3, ease: "power3.out" });
      });
      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { scale: 1, duration: 0.3, ease: "power3.out" });
      });
    });

    /* ---------------- HERO ANIMATIONS (ALL DEVICES) ---------------- */
    gsap.from(".hero-item", {
      y: 100,
      opacity: 0,
      stagger: 0.25,
      duration: 1.4,
      ease: "power4.out",
      delay: 0.2,
    });

    /* ---------------- ABOUT ---------------- */
    gsap.from(".about-item", {
      scrollTrigger: {
        trigger: ".about",
        start: "top 80%",
      },
      y: 120,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
    });

    /* ---------------- MENU (PINNED) ---------------- */
    const menuTrack = document.querySelector(".menu-track");

gsap.to(menuTrack, {
  x: () =>
    -(menuTrack.scrollWidth - window.innerWidth),
  ease: "none",
  scrollTrigger: {
    trigger: ".menu",
    start: "top top",
    end: () =>
      "+=" + (menuTrack.scrollWidth - window.innerWidth),
    scrub: 1,
    pin: true,
    anticipatePin: 1,
  },
});

    /* ---------------- EXPERIENCE ---------------- */
    gsap.from(".exp-text", {
      scrollTrigger: {
        trigger: ".experience",
        start: "top 75%",
      },
      y: 80,
      opacity: 0,
      stagger: 0.3,
      duration: 1,
      ease: "power4.out",
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.05,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <main className="bg-black text-white overflow-hidden">
      {/* CURSOR */}
     <div
  ref={cursorRef}
  className="hidden sm:block fixed top-0 left-0 w-4 h-4 rounded-full bg-white mix-blend-difference pointer-events-none z-9999"
/>


      {/* HERO */}
    <section className="relative min-h-screen overflow-hidden flex items-center justify-center">
  {/* VIDEO BACKGROUND */}
  <video
    className="absolute inset-0 w-full h-full object-cover"
    src="/Demo Rest.mp4"
    autoPlay
    muted
    loop
    playsInline
  />

  {/* DARK GRADIENT OVERLAY */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

  {/* HERO CONTENT */}
  <div className="relative z-10 text-center px-6 max-w-5xl">
    <p className="hero-item text-amber-400 text-lg tracking-widest uppercase mb-6 font-light">Premium Dining Destination</p>
    
    <h1 className="hero-item text-6xl sm:text-7xl lg:text-8xl font-light tracking-tighter leading-none">
      <span className="bg-gradient-to-r from-white via-gray-200 to-amber-200 bg-clip-text text-transparent">
        Demo Restaurant
      </span>
    </h1>

    <p className="hero-item mt-8 text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
      Where culinary excellence meets innovation. Indulge in an unforgettable gastronomic journey.
    </p>

    <button className="hero-item magnetic premium-btn mt-12 px-10 py-4 bg-white text-black font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all">
      Discover Menu
    </button>
  </div>
</section>

      {/* ABOUT */}
      <section className="about min-h-screen flex items-center px-6 py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="about-item">
            <p className="text-amber-400 text-sm tracking-widest uppercase mb-4 font-light">About Our Legacy</p>
            <h2 className="text-5xl md:text-6xl font-light leading-tight mb-8">
              The Art of Fine Dining
            </h2>
            <p className="text-lg text-gray-300 font-light leading-relaxed mb-6">
              We reimagine gastronomy by merging time-honored culinary traditions with cutting-edge innovation. Each dish is a masterpiece, curated by renowned chefs and presented with meticulous attention to detail.
            </p>
            <p className="text-sm text-gray-400 font-light">
              ✦ Award-winning Chef  ✦  Michelin Standards  ✦  Bespoke Experiences
            </p>
          </div>
          <div className="about-item relative group">
           <img src="https://plus.unsplash.com/premium_photo-1661883237884-263e8de8869b?q=80&w=1189&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Restaurant Interior" className="object-cover w-full h-full rounded-3xl" />
          </div>
        </div>
      </section>

      {/* MENU (HORIZONTAL SCROLL) */}
      <section className="menu h-screen overflow-hidden bg-gradient-to-b from-black via-gray-950 to-black py-12">
        <div className="mb-12 text-center">
          <p className="text-amber-400 text-sm tracking-widest uppercase mb-2">Culinary Collection</p>
          <h2 className="text-4xl md:text-5xl font-light">Explore Our Menu</h2>
        </div>
        <div className="menu-track flex h-[70%] items-center px-20 gap-8">
          {[
            { name: "Starters", icon: "🥂" },
            { name: "Mains", icon: "🍽️" },
            { name: "Desserts", icon: "🍰" },
            { name: "Drinks", icon: "🍷" }
          ].map((item) => (
            <div
              key={item.name}
              className="menu-item min-w-[55vw] h-full rounded-3xl bg-gradient-to-br from-white/5 to-white/2 border border-white/20 border-opacity-50 flex flex-col items-center justify-center gap-6 text-center shadow-2xl hover:border-white/40 transition-all duration-500 backdrop-blur-sm"
            >
              <span className="text-6xl">{item.icon}</span>
              <h3 className="text-3xl font-light">{item.name}</h3>
            </div>
          ))}
        </div>
      </section>


      {/* EXPERIENCE */}
      <section className="experience min-h-screen flex items-center justify-center px-6 py-20">
        <div className="text-center max-w-4xl">
          <p className="exp-text text-amber-400 text-sm tracking-widest uppercase mb-6">Our Philosophy</p>
          <h2 className="exp-text text-5xl md:text-6xl font-light leading-tight mb-8">
            Every Moment, 
            <span className="block bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">Perfectly Crafted</span>
          </h2>
          <p className="exp-text mt-8 text-lg text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            From the finest ingredients sourced globally to the precise execution by our award-winning team, we craft experiences that transcend mere dining. Each plate tells a story of passion, precision, and timeless elegance.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-900/10 to-transparent" />
        <div className="relative z-10 text-center max-w-3xl">
          <p className="text-amber-400 text-sm tracking-widest uppercase mb-6">Book Your Experience</p>
          <h2 className="text-5xl md:text-6xl font-light leading-tight mb-8">
            Reserve Your 
            <span className="block">Table Today</span>
          </h2>
          <p className="text-lg text-gray-300 font-light mb-12">
            Join us for an extraordinary culinary experience. Our exclusive reservations ensure an intimate and personalized service.
          </p>
          <button className="magnetic premium-btn px-12 py-5 text-lg bg-gradient-to-r from-amber-400 to-orange-300 text-black font-semibold rounded-full shadow-2xl hover:shadow-amber-400/50 transition-all duration-300">
            Reserve Now
          </button>
        </div>
      </section>
    </main>
  );
};

export default Home;
