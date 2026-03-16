"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";

const PHONE = "(714) 393-3239";
const PHONE_LINK = "tel:+17143933239";
const INSTAGRAM = "starsandstripesbuildingco";

const services = [
  {
    title: "Epoxy Flooring",
    desc: "Industrial-grade epoxy systems for garages, warehouses, and commercial spaces. Flake, metallic, and solid color options.",
    img: "/images/gallery/metallic-epoxy.png",
  },
  {
    title: "Bathroom Remodeling",
    desc: "Complete bathroom transformations from tile to fixtures. Custom showers, vanities, and tub surrounds.",
    img: "/images/gallery/shower-hex.png",
  },
  {
    title: "Commercial Flooring",
    desc: "FDA-compliant flooring for restaurants, food processing, and commercial kitchens. Built to withstand heavy use.",
    img: "/images/gallery/red-kitchen.png",
  },
  {
    title: "Custom Woodwork",
    desc: "Statement accent walls, built-in entertainment centers, and custom cabinetry that transforms any room.",
    img: "/images/gallery/accent-wall.png",
  },
  {
    title: "Concrete & Outdoor",
    desc: "Patios, walkways, retaining walls, and decorative concrete for beautiful outdoor living spaces.",
    img: "/images/gallery/stepping-stones.png",
  },
  {
    title: "New Construction",
    desc: "Ground-up residential and commercial builds with detail-driven craftsmanship from foundation to finish.",
    img: "/images/gallery/marble-bath.png",
  },
];

const stats = [
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "+", label: "Projects Completed" },
  { value: 100, suffix: "%", label: "Licensed & Insured" },
  { value: 5, suffix: "★", label: "Star Rated" },
];

const galleryItems = [
  { src: "/images/gallery/shower-hex.png", category: "Residential", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/garage-epoxy-1.png", category: "Garage", span: "col-span-1 row-span-1 md:col-span-2" },
  { src: "/images/gallery/blue-tile-vanity.png", category: "Residential", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/metallic-epoxy.png", category: "Epoxy", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/accent-wall.png", category: "Custom", span: "col-span-1 row-span-1 md:col-span-2" },
  { src: "/images/gallery/red-kitchen.png", category: "Commercial", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/double-vanity.png", category: "Residential", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/green-epoxy.png", category: "Commercial", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/tub-shower.png", category: "Residential", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/warehouse.png", category: "Industrial", span: "col-span-1 row-span-1 md:col-span-2" },
  { src: "/images/gallery/entertainment-center.png", category: "Custom", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/stair-epoxy.png", category: "Commercial", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/blue-tile-shower.png", category: "Residential", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/garage-epoxy-2.png", category: "Garage", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/geometric-wall.png", category: "Custom", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/walkin-shower.png", category: "Residential", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/nail-salon.png", category: "Commercial", span: "col-span-1 row-span-1 md:col-span-2" },
  { src: "/images/gallery/vanity-lights.png", category: "Residential", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/metallic-red.png", category: "Epoxy", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/industrial-floor.png", category: "Industrial", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/freestanding-tub.png", category: "Residential", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/stepping-stones.png", category: "Outdoor", span: "col-span-1 row-span-1" },
  { src: "/images/gallery/event-space.png", category: "Commercial", span: "col-span-1 row-span-1 md:col-span-2" },
  { src: "/images/gallery/bathroom-pattern.png", category: "Residential", span: "col-span-1 row-span-1" },
];

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/* ──────────────────────────────────────────────────────────
   useInView — triggers "in-view" class via IntersectionObserver
   ────────────────────────────────────────────────────────── */
function useInView(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return ref;
}

/* ──────────────────────────────────────────────────────────
   Animated counter hook
   ────────────────────────────────────────────────────────── */
function useCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    let startTime: number;
    let rafId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [started, target, duration]);

  return { ref, count };
}

/* ══════════════════════════════════════════════════════════
   MAIN PAGE COMPONENT
   ══════════════════════════════════════════════════════════ */
export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setHeroLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".stagger-children");
    els.forEach((parent) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            const children = parent.querySelectorAll(".stagger-item");
            children.forEach((child, i) => {
              setTimeout(() => {
                child.classList.add("in-view");
              }, i * 120);
            });
            observer.unobserve(parent);
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(parent);
    });
  }, []);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  return (
    <>
      {/* ── HEADER ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "header-glass shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 shrink-0">
              <Image
                src="/images/logo-icon.png"
                alt="Stars & Stripes Building Co."
                width={40}
                height={40}
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain invert"
              />
              <span className="font-display text-base sm:text-lg tracking-widest text-white hidden md:block">
                STARS & STRIPES
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-display text-sm tracking-[0.2em] text-white/80 hover:text-gold transition-colors duration-300 uppercase"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-4">
              <a
                href={PHONE_LINK}
                className="hidden sm:inline-flex btn-primary text-sm py-3 px-6"
              >
                FREE ESTIMATE
              </a>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden flex flex-col gap-1.5 p-2"
                aria-label="Toggle menu"
              >
                <span
                  className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                    mobileMenuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span
                  className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                    mobileMenuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                    mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-500 overflow-hidden ${
            mobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="header-glass border-t border-white/10 px-6 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="block font-display text-base tracking-[0.15em] text-white/90 hover:text-gold py-3 uppercase transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PHONE_LINK}
              onClick={closeMobileMenu}
              className="block font-display text-base tracking-wider text-gold py-3"
            >
              {PHONE}
            </a>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="hero-bg animate-hero-zoom">
          <Image
            src="/images/hero-flag-garage.png"
            alt="Stars and Stripes Building Co. project"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="hero-overlay" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          {/* Animated headline */}
          <div className="mb-2">
            <div className="text-reveal">
              <h1
                className={`text-reveal-inner font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-white leading-[0.9] ${
                  heroLoaded ? "revealed" : ""
                }`}
              >
                STARS & STRIPES
              </h1>
            </div>
          </div>
          <div className="mb-6">
            <div className="text-reveal">
              <span
                className={`text-reveal-inner font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-[0.3em] text-gold leading-tight ${
                  heroLoaded ? "revealed" : ""
                }`}
                style={{ animationDelay: "0.15s" }}
              >
                BUILDING CO.
              </span>
            </div>
          </div>

          {/* Red line */}
          <div
            className={`mx-auto w-32 sm:w-48 h-[3px] bg-patriot-red mb-6 transition-transform duration-1000 ease-out origin-center ${
              heroLoaded ? "scale-x-100" : "scale-x-0"
            }`}
            style={{ transitionDelay: "0.6s" }}
          />

          {/* Tagline */}
          <p
            className={`font-body text-sm sm:text-base md:text-lg tracking-[0.25em] text-white/70 uppercase mb-10 transition-all duration-700 ${
              heroLoaded
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "0.8s" }}
          >
            New Construction &middot; Remodeling &middot; Detail-Driven Craftsmanship
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 ${
              heroLoaded
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "1s" }}
          >
            <a href="#gallery" className="btn-primary">
              VIEW OUR WORK
            </a>
            <a href={PHONE_LINK} className="btn-outline">
              {PHONE}
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-700 ${
            heroLoaded ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "1.4s" }}
        >
          <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase font-display">
            Scroll
          </span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-white/40 to-transparent relative overflow-hidden">
            <div className="absolute w-full h-3 bg-white/80 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="relative py-16 sm:py-20 bg-patriot-navy">
        <div className="stripe-bar" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-20 sm:py-32 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="WHAT WE DO"
            subtitle="From residential remodels to 50,000+ sq ft industrial flooring, we bring precision and pride to every project."
          />

          <div className="stagger-children grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="stagger-item fade-up service-card group bg-grey-900 border border-white/5 overflow-hidden"
              >
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <Image
                    src={service.img}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-grey-900 via-transparent to-transparent" />
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-xl sm:text-2xl tracking-wider text-white mb-3">
                    {service.title}
                  </h3>
                  <div className="section-divider mb-4" />
                  <p className="text-white/60 text-sm sm:text-base leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="py-20 sm:py-32 bg-patriot-navy/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="OUR WORK"
            subtitle="Every project reflects our commitment to craftsmanship. Here's a look at what we do."
          />

          <div className="stagger-children grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 auto-rows-[280px] sm:auto-rows-[320px]">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className={`stagger-item scale-in gallery-card ${item.span}`}
              >
                <Image
                  src={item.src}
                  alt={`${item.category} project`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  loading="lazy"
                />
                <div className="card-overlay">
                  <span className="font-display text-sm tracking-[0.2em] text-gold uppercase">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-20 sm:py-32 bg-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AboutText />
            <AboutImage />
          </div>
        </div>
      </section>

      {/* ── CONTACT / CTA ── */}
      <section
        id="contact"
        className="relative py-24 sm:py-36 parallax-bg"
        style={{ backgroundImage: "url(/images/gallery/event-space.png)" }}
      >
        <div className="absolute inset-0 bg-patriot-navy/90" />
        <ContactContent />
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-dark border-t border-white/5">
        <div className="stripe-bar" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/images/logo-icon.png"
                  alt="Stars & Stripes"
                  width={32}
                  height={32}
                  className="invert"
                />
                <span className="font-display text-base tracking-widest text-white">
                  STARS & STRIPES
                </span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                New Construction &middot; Remodeling &middot; Detail-Driven
                Craftsmanship. Serving Orange County and beyond.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-display text-sm tracking-[0.2em] text-gold mb-4">
                QUICK LINKS
              </h4>
              <nav className="space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block text-white/50 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display text-sm tracking-[0.2em] text-gold mb-4">
                GET IN TOUCH
              </h4>
              <div className="space-y-3 text-sm">
                <a
                  href={PHONE_LINK}
                  className="block text-white/80 hover:text-gold transition-colors font-display text-lg tracking-wider"
                >
                  {PHONE}
                </a>
                <a
                  href={`https://instagram.com/${INSTAGRAM}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/50 hover:text-white transition-colors"
                >
                  @{INSTAGRAM}
                </a>
                <p className="text-white/40">Orange County, CA</p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-xs">
              &copy; {new Date().getFullYear()} Stars & Stripes Building Co. All
              rights reserved.
            </p>
            <p className="text-white/20 text-xs">
              Built with pride in the USA
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ══════════════════════════════════════════════════════════
   SUB-COMPONENTS
   ══════════════════════════════════════════════════════════ */

function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  const ref = useInView();

  return (
    <div ref={ref} className="fade-up text-center mb-12 sm:mb-16">
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-white mb-4">
        {title}
      </h2>
      <div className="section-divider mx-auto mb-6" />
      <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}

function StatCard({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const { ref, count } = useCounter(value);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl sm:text-5xl md:text-6xl text-white counter-value">
        {count}
        <span className="text-gold">{suffix}</span>
      </div>
      <p className="font-display text-xs sm:text-sm tracking-[0.2em] text-white/50 mt-2 uppercase">
        {label}
      </p>
    </div>
  );
}

function AboutText() {
  const ref = useInView();

  return (
    <div ref={ref} className="slide-left">
      <span className="font-display text-sm tracking-[0.3em] text-gold uppercase block mb-4">
        About Us
      </span>
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-white mb-6 leading-[1.1]">
        BUILT ON
        <br />
        <span className="text-patriot-red">PRIDE</span>
      </h2>
      <div className="section-divider mb-8" />
      <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-6">
        Stars & Stripes Building Co. is an Orange County-based construction
        company built on the values of hard work, integrity, and detail-driven
        craftsmanship. From residential bathroom remodels to 50,000+ square foot
        industrial flooring projects, we bring the same level of precision and
        pride to every job.
      </p>
      <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-8">
        Whether you need a stunning new epoxy garage floor, a complete bathroom
        renovation, or commercial-grade flooring for your business, our
        experienced team delivers results that exceed expectations.
      </p>
      <div className="flex flex-wrap gap-4">
        <a href="#contact" className="btn-primary text-sm py-3 px-6">
          GET A FREE ESTIMATE
        </a>
        <a href={PHONE_LINK} className="btn-outline text-sm py-3 px-6">
          CALL NOW
        </a>
      </div>
    </div>
  );
}

function AboutImage() {
  const ref = useInView();

  return (
    <div ref={ref} className="slide-right relative">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src="/images/gallery/entertainment-center.png"
          alt="Custom built-in entertainment center by Stars & Stripes"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          loading="lazy"
        />
      </div>
      {/* Decorative border offset */}
      <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 w-full h-full border-2 border-patriot-red -z-10" />
    </div>
  );
}

function ContactContent() {
  const ref = useInView();

  return (
    <div ref={ref} className="fade-up relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
      <span className="font-display text-sm tracking-[0.3em] text-gold uppercase block mb-4">
        Let&apos;s Build Something Great
      </span>
      <h2 className="font-display text-4xl sm:text-5xl md:text-7xl tracking-wider text-white mb-6">
        READY TO BUILD?
      </h2>
      <div className="section-divider mx-auto mb-8" />
      <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-4 max-w-xl mx-auto">
        From a free estimate to project completion, we make the process
        simple and stress-free. Call us today or reach out on Instagram.
      </p>
      <p className="text-white/50 text-sm mb-10">
        Serving Orange County, CA &amp; Surrounding Areas
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
        <a href={PHONE_LINK} className="btn-primary text-xl sm:text-2xl py-5 px-10">
          {PHONE}
        </a>
      </div>

      <a
        href={`https://instagram.com/${INSTAGRAM}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-white/50 hover:text-gold transition-colors text-sm"
      >
        <svg
          className="w-5 h-5"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
            clipRule="evenodd"
          />
        </svg>
        @{INSTAGRAM}
      </a>
    </div>
  );
}
