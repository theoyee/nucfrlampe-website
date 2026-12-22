"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Icon from "./Icon";
import {
  actions,
  nav,
  notices,
  routes,
  sectors,
  unionName,
  newsArticles,
  newsCategories,
  searchIndex,
} from "./site-data";
import { Phone, Mail } from "lucide-react";

import { siFacebook, siX, siInstagram, siYoutube } from "simple-icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const wrap = "mx-auto w-full max-w-[1234px] px-4 sm:px-8";
const control =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-4 py-2.5 text-label font-semibold leading-5 transition-colors disabled:cursor-not-allowed disabled:bg-rule disabled:text-muted";
const primary = `${control} bg-union text-white hover:bg-forest`;
const outline = `${control} border border-rule bg-white text-forest hover:border-union hover:bg-mist`;
const danger = `${control} bg-urgent text-white hover:bg-[#9e2622]`;
const iconButton =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-control transition-colors";
const field =
  "min-h-12 w-full rounded-control border border-[#80968a] bg-white px-3 py-2 text-body text-ink placeholder:text-muted";
const eyebrow =
  "flex items-center gap-2.5 text-label font-bold uppercase tracking-[0.13em] text-union pb-10";
const panel = "rounded-card border border-rule bg-white p-5 shadow-card sm:p-8";

function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      href="/"
      aria-label="NUCFRLANMPE home"
      className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-control"
    >
      <span
        aria-label="[PLACEHOLDER] Official union logo"
        role="img"
        className={`grid size-10 shrink-0 place-items-center ${
          inverse
            ? "border-white/50 text-white"
            : "border-union/45 bg-mist text-union"
        }`}
      >
        <img
          src={inverse ? "/logo.webp" : "/logo.jpg"}
          alt="NUCFRLANMPE"
          className="size-full object-contain"
        />
      </span>
      <span className="grid">
        <strong className="font-display text-[19px] leading-none tracking-[-0.035em]">
          NUCFRLANMPE
        </strong>
        <span
          className={`mt-1 text-[12px] leading-none ${
            inverse ? "text-[#c4d9cf]" : "text-muted"
          }`}
        >
          Peace and Labour Justice
        </span>
      </span>
    </a>
  );
}

function Header({ path }: { path: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();

  const searchResults = normalized
    ? searchIndex.filter((item) => {
        const searchableText = [
          item.label,
          item.href,
          item.keywords,
          item.content,
        ]
          .join(" ")
          .toLowerCase();

        return normalized
          .split(/\s+/)
          .every((word) => searchableText.includes(word));
      })
    : [];

  // const searchItems = [
  //   ...routes,
  //   { label: "Find my branch", href: "/branches/" },
  //   { label: "Circulars & agreements", href: "/resources/" },
  // ];

  // const searchResults = normalized
  //   ? searchItems.filter((item) =>
  //       item.label.toLowerCase().includes(normalized),
  //     )
  //   : [];
  const navLinks = nav.map((item) => {
    const current = path.startsWith(item.href);
    return (
      <a
        key={item.href}
        href={item.href}
        aria-current={current ? "page" : undefined}
        className={`inline-flex min-h-11 items-center rounded-control px-2 text-label font-semibold hover:bg-mist hover:text-union ${
          current ? "text-union" : "text-ink"
        }`}
      >
        {item.label}
      </a>
    );
  });

  const socialLinks = [
    { name: "Facebook", href: "#", icon: siFacebook },
    { name: "X", href: "#", icon: siX },
    { name: "YouTube", href: "#", icon: siYoutube },
    { name: "Instagram", href: "#", icon: siInstagram },
  ];

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-2 z-60 -translate-y-24 rounded-control bg-white px-4 py-3 font-semibold text-forest focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_#04281a15]">
        <div className="bg-urgent/90 text-mist">
          <div
            className={`${wrap} flex min-h-11 items-center justify-between gap-2`}
          >
            <p className="flex items-center gap-2 text-label font-medium">
              <span className="inline-flex flex-wrap items-center gap-7 text-xs max-md:hidden">
                <a
                  href="tel:+234XXXXXXXXXX"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call us: +234-XXX-XXX-XXXX</span>
                </a>

                <a
                  href="mailto:info@nucfrlanmpe.org"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Email: info@nucfrlanmpe.org</span>
                </a>
              </span>
            </p>
            <div className="text-white">
              <div className="ml-auto flex items-center justify-between gap-x-5">
                <div className="flex items-center gap-2">
                  {socialLinks.map(({ name, href, icon }) => (
                    <a
                      key={name}
                      href={href}
                      aria-label={name}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-8 w-8 items-center justify-center rounded-[3px] bg-[#D71920] transition-all duration-200 hover:bg-white"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4 fill-white transition-colors duration-200 group-hover:fill-[#087A35]"
                        aria-hidden="true"
                      >
                        <path d={icon.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className={`${wrap} flex min-h-[72px] items-center justify-between gap-2 lg:gap-4`}
        >
          <Brand />
          <nav
            aria-label="Main navigation"
            className="hidden items-center justify-center gap-0.5 min-[1100px]:flex xl:gap-2"
          >
            {navLinks}
          </nav>
          <div className="flex items-center gap-0.5 sm:gap-2">
            <button
              type="button"
              ref={trigger}
              aria-label="Search the website"
              title="Search"
              className={`${iconButton} text-forest hover:bg-mist`}
              onClick={() => dialog.current?.showModal()}
            >
              <Icon name="search" size={21} />
            </button>
            <button
              type="button"
              aria-expanded={menu}
              aria-controls="mobile-nav"
              aria-label={menu ? "Close menu" : "Open menu"}
              className={`${iconButton} text-forest hover:bg-mist min-[1100px]:hidden`}
              onClick={() => setMenu(!menu)}
            >
              <Icon name={menu ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          hidden={!menu}
          className="max-h-[65dvh] overflow-y-auto border-t border-rule bg-white px-4 py-2 min-[1100px]:hidden"
        >
          <div className="mx-auto grid max-w-site">{navLinks}</div>
        </nav>
      </header>
      <dialog
        ref={dialog}
        onClose={() => {
          setQuery("");
          trigger.current?.focus();
        }}
        aria-labelledby="search-title"
        className="m-auto max-h-[80dvh] w-[calc(100%-32px)] max-w-xl overflow-y-auto rounded-card border border-rule bg-white p-5 text-ink shadow-card backdrop:bg-forest/65 sm:p-8"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 id="search-title" className="text-section-title font-bold">
            Search this website
          </h2>
          <button
            type="button"
            className={`${iconButton} hover:bg-mist`}
            aria-label="Close search"
            onClick={() => dialog.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        <label className="grid gap-2 text-label font-semibold">
          Search by topic
          <input
            autoFocus
            className={field}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try “branch” or “chemical”"
          />
        </label>
        <div className="mt-4" aria-live="polite">
          {!normalized ? (
            <p className="text-label text-muted">
              Find sectors, services, notices and more.
            </p>
          ) : searchResults.length ? (
            <ul>
              {searchResults.map((item) => (
                <li key={item.label}>
                  <a
                    className="flex min-h-11 items-center justify-between border-b border-rule text-label font-semibold text-union hover:underline"
                    href={item.href}
                  >
                    {item.label}
                    <Icon name="arrow" size={16} />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-label text-muted">
              No results found. Try a shorter or different search.
            </p>
          )}
        </div>
      </dialog>
    </>
  );
}

function Photo({
  src,
  mobile,
  alt,
  eager = false,
  position = "center 30%",
}: {
  src: string;
  mobile?: string;
  alt: string;
  eager?: boolean;
  position?: string;
  mobilePosition?: string;
}) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div className="absolute inset-0 grid place-items-center bg-[#224835] text-white">
      <span className="flex items-center gap-2 rounded-control bg-forest px-3 py-2 text-label">
        <Icon name="image" />
        Photo unavailable
      </span>
    </div>
  ) : (
    <picture>
      {mobile && <source media="(max-width: 640px)" srcSet={mobile} />}
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className="absolute inset-0 size-full object-cover"
        style={{
          objectPosition: position,
        }}
      />
    </picture>
  );
}

const slides = [
  {
    kicker: "National trade union · Est. 1996",
    title: (
      <>
        Peace and
        <br />
        Labour Justice.
      </>
    ),
    copy: "One national union for workers in chemical, footwear, rubber, leather and non-metallic products.",
    href: "/about/",
    cta: "About the union",
    photo: "/union-hero.jpg",
    mobile: "/union-hero.jpg",
    position: "center 10%",
    mobilePosition: "center 10%",
    alt: "Workers representing Nigeria's industrial workforce",
  },
  {
    kicker: "Member services",
    title: (
      <>
        Find support
        <br />
        for work.
      </>
    ),
    copy: "Find your branch, check membership services or learn how to raise a workplace concern.",
    href: "/member-services/",
    cta: "Explore member services",
    photo: "/union-hero2.webp",
    mobile: "/union-hero2.webp",
    position: "65% 25%",
    mobilePosition: "55% 20%",
    alt: "Workers in an industrial workplace",
  },
  {
    kicker: "Our industries",
    title: (
      <>
        Five industries.
        <br />
        One union.
      </>
    ),
    copy: "Explore the industries that make up NUCFRLANMPE and find the information you need for your sector.",
    href: "/sectors/",
    cta: "Explore our sectors",
    photo: "/union-hero3.png",
    mobile: "/union-hero3.png",
    position: "center 30%",
    mobilePosition: "center 20%",
    alt: "Workers in manufacturing industries",
  },
  {
    kicker: "Workers' rights",
    title: (
      <>
        Every worker
        <br />
        deserves respect.
      </>
    ),
    copy: "Learn about workers' rights, workplace representation and the importance of fair treatment across our industries.",
    href: "/workers-rights/",
    cta: "Know your rights",
    photo: "/union-hero4.jpg",
    mobile: "/union-hero4.jpg",
    position: "center 65%",
    mobilePosition: "center 18%",
    alt: "Workers in a professional workplace",
  },
  {
    kicker: "Collective representation",
    title: (
      <>
        Stronger
        <br />
        together.
      </>
    ),
    copy: "Collective representation gives workers a stronger voice in shaping fair and respectful workplaces.",
    href: "/about/",
    cta: "Our mission",
    photo: "/union-hero5.jpg",
    mobile: "/union-hero5.jpg",
    position: "center 15%",
    mobilePosition: "center 18%",
    alt: "People standing together in solidarity",
  },
  {
    kicker: "News and updates",
    title: (
      <>
        The latest
        <br />
        from the union.
      </>
    ),
    copy: "Stay informed about union activities, industry developments, announcements and important updates.",
    href: "/news/",
    cta: "Read our updates",
    photo: "/union-hero6.jpg",
    mobile: "/union-hero6.jpg",
    position: "center 46%",
    mobilePosition: "center 18%",
    alt: "People attending an official meeting",
  },
  {
    kicker: "Leadership and governance",
    title: (
      <>
        Leadership
        <br />
        with purpose.
      </>
    ),
    copy: "Discover the leadership, structure and institutional responsibilities that guide the union.",
    href: "/leadership/",
    cta: "Meet our leadership",
    photo: "/union-hero7.jpg",
    mobile: "/union-hero7.jpg",
    position: "center 60%",
    mobilePosition: "center 15%",
    alt: "Union leadership and representatives",
  },
  {
    kicker: "National solidarity",
    title: (
      <>
        One voice.
        <br />
        Shared progress.
      </>
    ),
    copy: "Building solidarity and promoting cooperation among workers across Nigeria's chemical and allied industries.",
    href: "/about/",
    cta: "Discover our union",
    photo: "/union-hero8.jpeg",
    mobile: "/union-hero8.jpeg",
    position: "center 25%",
    mobilePosition: "center top%",
    alt: "Workers standing together",
  },
];

function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [cycle, setCycle] = useState(0);
  const [hidden, setHidden] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[index];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(media.matches);
    };
    const visibility = () => setHidden(document.hidden);
    update();
    visibility();
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from("[data-hero-anim]", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    { scope: heroRef, dependencies: [index, reduced] },
  );

  function change(next: number) {
    setIndex((next + slides.length) % slides.length);
    setCycle((value) => value + 1);
  }
  const hold = paused || hover || focus || hidden;
  const circle =
    "inline-flex size-11 items-center justify-center rounded-full border border-white/50 bg-forest/30 text-white enabled:hover:bg-white enabled:hover:text-forest disabled:border-white/25 disabled:text-[#c4d9cf]";

  return (
    <section
      ref={heroRef}
      aria-label="Highlights"
      aria-roledescription="carousel"
      className="relative isolate bg-forest text-white"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHover(true);
      }}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocus(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          change(index + (event.key === "ArrowLeft" ? -1 : 1));
        }
      }}
      onTouchStart={(event) => {
        start.current = {
          x: event.touches[0].clientX,
          y: event.touches[0].clientY,
        };
      }}
      onTouchEnd={(event) => {
        if (!start.current) return;
        const dx = event.changedTouches[0].clientX - start.current.x;
        const dy = event.changedTouches[0].clientY - start.current.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5)
          change(index + (dx < 0 ? 1 : -1));
        start.current = null;
      }}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {slide.photo ? (
          <Photo
            src={slide.photo}
            mobile={slide.mobile}
            alt={slide.alt}
            eager={index === 0}
            position={slide.position}
            mobilePosition={slide.mobilePosition}
          />
        ) : (
          <svg
            aria-hidden="true"
            className="absolute right-0 top-0 h-full w-full text-[#387957] sm:w-3/5"
            viewBox="0 0 600 470"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <pattern
                id="grid"
                width="42"
                height="42"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M42 0H0V42"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="600" height="470" fill="url(#grid)" />
            <g fill="none" stroke="#71b38e" strokeWidth="1.5">
              <path d="m65 242 228-136 229 136-229 136Z" />
              <path d="m65 192 228-136 229 136-229 136Z" />
              <path d="m65 142 228-136 229 136-229 136Z" />
            </g>
          </svg>
        )}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#031c12f5_0%,#041f15d9_32%,#04251a39_100%)] sm:bg-[linear-gradient(90deg,#031e14fa_0%,#041f15e6_24%,#04251a94_52%,#04251a12_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#02190fdf,transparent_55%)]" />
      </div>
      <div
        className={`${wrap} flex min-h-[554px] flex-col justify-end pb-[77px] pt-14 sm:min-h-[568px] sm:pb-[86px] sm:pt-[72px]`}
      >
        <div
          aria-roledescription="slide"
          role="group"
          aria-label={`${index + 1} of ${slides.length}`}
          aria-live={hold || reduced ? "polite" : "off"}
          className="flex min-h-[316px] flex-col items-start sm:min-h-[326px]"
        >
          <p
            data-hero-anim
            className="mb-5 flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.15em] text-[#daf3e4]"
          >
            <span className="h-0.5 w-6 bg-[#7bca9c]" />
            {slide.kicker}
          </p>
          <h1
            data-hero-anim
            className="max-w-3xl text-[clamp(2.9rem,7vw,4.75rem)] font-bold leading-[0.99] tracking-[-0.062em]"
          >
            {slide.title}
          </h1>
          <p
            data-hero-anim
            className="mt-5 max-w-[470px] text-body leading-relaxed text-[#edf4ef] sm:text-lead"
          >
            {slide.copy}
          </p>
          <div
            data-hero-anim
            className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3"
          >
            <a className={primary} href={slide.href}>
              {slide.cta}
              <Icon name="arrow" size={17} />
            </a>
            <a
              className={`${control} border border-white/65 bg-forest/35 text-white hover:bg-white hover:text-forest`}
              href="/branches/"
            >
              <Icon name="pin" size={17} />
              Find my branch
            </a>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 sm:gap-3">
            <span
              className="hidden pr-1 text-caption font-semibold tabular-nums text-[#e3efe7] min-[380px]:inline"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
            <div className="flex items-center">
              {slides.map((item, i) => (
                <button
                  key={item.kicker}
                  type="button"
                  aria-label={`Go to slide ${i + 1}: ${item.kicker}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => change(i)}
                  className="grid size-11 place-items-center rounded-full"
                >
                  <span
                    className={`h-1.5 w-5 overflow-hidden rounded-full ${
                      i === index ? "bg-[#7bca9c]" : "bg-white/55"
                    }`}
                  >
                    {i === index && !reduced && (
                      <span
                        key={cycle}
                        onAnimationEnd={() => {
                          if (!hold && !reduced) change(index + 1);
                        }}
                        className="block h-full origin-left animate-[slide-progress_6s_linear_forwards] bg-white"
                        style={{
                          animationPlayState: hold ? "paused" : "running",
                        }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="mr-3 hidden text-caption text-[#edf4ef] md:inline">
              {slide.photo
                ? "[PLACEHOLDER] Illustrative photo"
                : "[PLACEHOLDER] Sector photo"}
            </span>
            <button
              type="button"
              className={circle}
              aria-label={paused ? "Play carousel" : "Pause carousel"}
              disabled={reduced}
              onClick={() => setPaused(!paused)}
            >
              <Icon name={paused || reduced ? "play" : "pause"} size={17} />
            </button>
            <button
              type="button"
              className={circle}
              aria-label="Previous slide"
              onClick={() => change(index - 1)}
            >
              <Icon name="left" size={18} />
            </button>
            <button
              type="button"
              className={circle}
              aria-label="Next slide"
              onClick={() => change(index + 1)}
            >
              <Icon name="right" size={18} />
            </button>
          </div>
        </div>
        <span className="mt-1 text-caption text-[#e3efe7] md:hidden">
          {slide.photo
            ? "[PLACEHOLDER] Illustrative photo"
            : "[PLACEHOLDER] Sector photo"}
        </span>
      </div>
    </section>
  );
}

function Actions({ overlap = false }: { overlap?: boolean }) {
  return (
    <section
      aria-label="Quick actions"
      className={`${wrap} relative ${overlap ? "z-10 -mt-13 sm:-mt-14" : ""}`}
    >
      <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {actions.map((action) => {
          const urgent = action.icon === "alert";
          return (
            <a
              key={action.label}
              href={action.href}
              data-reveal-card
              className={`group flex min-h-[150px] flex-col rounded-card border border-rule bg-white p-3.5 shadow-card transition-colors hover:border-union sm:p-5 ${
                urgent ? "hover:border-urgent" : ""
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span
                  className={`grid size-10 place-items-center rounded-control ${
                    urgent ? "bg-[#fbeae7] text-urgent" : "bg-mist text-union"
                  }`}
                >
                  <Icon name={action.icon} size={21} />
                </span>
                <span className={urgent ? "text-urgent" : "text-union"}>
                  <Icon name="arrow" size={19} />
                </span>
              </div>
              <h3 className="font-display text-[17px] font-bold leading-tight tracking-[-0.025em] sm:text-[19px]">
                {action.label}
              </h3>
              <p className="mt-1.5 text-label leading-snug text-muted">
                {action.text}
              </p>
            </a>
          );
        })}
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    ["1996", "Year formed"],
    ["05", "Industries represented"],
    ["10,000+", "Union members"],
    ["28", "Branches & zones"],
  ];
  return (
    <section
      aria-label="The union at a glance"
      className={`${wrap} py-10 sm:py-12`}
    >
      <dl
        data-reveal-group
        className="grid grid-cols-2 divide-rule border-y border-rule sm:grid-cols-4 sm:divide-x"
      >
        {stats.map(([value, label], i) => (
          <div
            key={label}
            data-reveal-item
            className={`flex flex-col-reverse items-start gap-1.5 px-2 py-4 sm:items-center sm:p-5 ${
              i < 4 ? "max-sm:border-b max-sm:border-rule" : ""
            }`}
          >
            <dt className="text-label font-medium text-muted">{label}</dt>
            <dd
              className={`flex min-h-10 items-center font-display font-bold leading-none tracking-[-0.035em] text-union ${
                i < 4 ? "text-[36px]" : "text-[16px] sm:text-[19px]"
              }`}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function SectionHeading({
  label,
  title,
  copy,
  link,
}: {
  label: string;
  title: string;
  copy?: string;
  link?: { href: string; text: string };
}) {
  return (
    <div
      data-reveal-card
      className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-8"
    >
      <div>
        <p className={eyebrow}>
          <span className="h-0.5 w-5 bg-union" />
          {label}
        </p>
        <h2 className="mt-2 font-bold leading-[1.05] tracking-[-0.05em] text-forest text-section-title sm:text-[42px]">
          {title}
        </h2>
        {copy && (
          <p className="mt-3 max-w-xl text-body leading-relaxed text-muted">
            {copy}
          </p>
        )}
      </div>
      {link && (
        <a href={link.href} className={outline}>
          {link.text}
          <Icon name="arrow" size={17} />
        </a>
      )}
    </div>
  );
}

function SectorCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-6">
      {sectors.map((sector, i) => (
        <a
          key={sector.slug}
          href={`/sectors/${sector.slug}/`}
          data-reveal-card
          className={`group relative isolate flex min-h-[230px] flex-col overflow-hidden rounded-2xl border border-[#e2e9e3] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#007A3D]/40 hover:shadow-[0_18px_45px_rgba(0,60,30,0.09)] sm:p-7 xl:col-span-2 ${
            sectors.length === 5 && i === 3
              ? "xl:col-start-2"
              : sectors.length === 5 && i === 4
                ? "xl:col-start-4"
                : ""
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-7 -z-10 select-none text-[116px] font-black leading-none tracking-[-0.09em] text-[#007A3D]/[0.035] transition-colors duration-300 group-hover:text-[#007A3D]/[0.08]"
          >
            {String(i + 1).padStart(2, "0")}
          </span>

          <div className="flex items-start justify-between">
            <span className="grid size-12 place-items-center rounded-xl bg-[#eaf5ee] text-[#007A3D] transition-colors duration-300 group-hover:bg-[#007A3D] group-hover:text-white">
              <Icon name={sector.icon} size={24} />
            </span>

            <span className="text-xs font-bold tracking-[0.12em] text-[#8b9b90]">
              SECTOR {String(i + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="mt-8">
            <h3 className="font-display text-xl font-bold tracking-[-0.04em] text-[#102b1d] transition-colors group-hover:text-[#007A3D] sm:text-2xl">
              {sector.name}
            </h3>

            <p className="mt-2 max-w-[290px] text-sm leading-relaxed text-[#68776d]">
              {sector.description}
            </p>
          </div>

          <div className="mt-auto flex items-center justify-between pt-6">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#007A3D]">
              Explore sector
            </span>

            <span className="grid size-9 -rotate-45 place-items-center rounded-full border border-[#dce8df] text-[#007A3D] transition-all duration-300 group-hover:border-[#007A3D] group-hover:bg-[#007A3D] group-hover:text-white">
              <Icon name="arrow" size={17} />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}

function Leadership() {
  const leadership = [
    {
      role: "National President",
      name: "Comrade Bolarinwa Sunday",
      image: "/president.jpeg",
      biography:
        "Leads NUCFRLANMPE's national advocacy for workers' rights, improved welfare, decent employment and stronger industrial relations. Since assuming office in 2024, he has engaged employers and stakeholders on policies affecting workers and the industries they represent.",
      social: {
        facebook: "",
        x: "",
        linkedin: "",
      },
    },
    {
      role: "General Secretary",
      name: "Comrade Tunde Olagoke",
      image: "/gen_sec.jpg",
      biography:
        "Serves as the General Secretary of NUCFRLANMPE, supporting the union's national administration and industrial relations activities. He has represented the union in engagements with industry stakeholders, advocating collaboration, productivity and sustainable industrial development.",
      social: {
        facebook: "",
        x: "",
        linkedin: "",
      },
    },
  ];

  return (
    <section className="border-y border-rule bg-white py-12 sm:py-16">
      <div className={wrap}>
        <SectionHeading
          label="National leadership"
          title="Union leadership"
          link={{
            href: "/about/#leadership",
            text: "About our leadership",
          }}
        />

        <div id="leadership" className="grid scroll-mt-36 gap-4 md:grid-cols-2">
          {leadership.map((person) => (
            <article
              key={person.role}
              data-reveal-card
              className="flex overflow-hidden rounded-card border border-rule bg-paper"
            >
              <div className="relative min-h-[190px] w-[38%] shrink-0 overflow-hidden border-r border-rule bg-mist sm:min-h-[220px]">
                <img
                  src={person.image}
                  alt={person.name}
                  className="absolute inset-0 size-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              <div className="min-w-0 self-center p-4 sm:p-6">
                <p className="text-label font-semibold text-union">
                  {person.role}
                </p>

                <h3 className="mt-1 break-words text-[19px] font-bold tracking-[-0.03em] text-forest sm:text-card-title">
                  {person.name}
                </h3>

                <p className="mt-2 text-label leading-relaxed text-muted">
                  {person.biography}
                </p>

                {(person.social.facebook ||
                  person.social.x ||
                  person.social.linkedin) && (
                  <div className="mt-4 flex items-center gap-4">
                    {person.social.facebook && (
                      <a
                        href={person.social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${person.name} on Facebook`}
                      >
                        <Icon name="facebook" size={17} />
                      </a>
                    )}

                    {person.social.x && (
                      <a
                        href={person.social.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${person.name} on X`}
                      >
                        <Icon name="twitter" size={17} />
                      </a>
                    )}

                    {person.social.linkedin && (
                      <a
                        href={person.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${person.name} on LinkedIn`}
                      >
                        <Icon name="linkedin" size={17} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function NoticeList({ items = notices }: { items?: typeof notices }) {
  return (
    <ul className="divide-y divide-rule">
      {items.map((notice) => (
        <li key={notice.type} className="flex items-start gap-3 py-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-control bg-mist text-union">
            <Icon name="files" size={19} />
          </span>
          <div>
            <p className="text-caption font-bold uppercase tracking-wider text-union">
              {notice.type}
            </p>
            <h3 className="mt-1 text-body font-bold leading-tight">
              {notice.title}
            </h3>
            <p className="mt-1 text-label text-muted">
              {notice.date} · File not available
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Newsroom({ home = false }: { home?: boolean }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const featured = newsArticles.find((article) => article.featured);

  const articles = useMemo(() => {
    return newsArticles.filter((article) => {
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory;

      const matchesSearch =
        `${article.title} ${article.excerpt} ${article.category}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesCategory && matchesSearch && !article.featured;
    });
  }, [activeCategory, search]);

  const displayedArticles = home ? articles.slice(0, 3) : articles;

  return (
    <section className={home ? "py-12 sm:py-16" : "pb-16"}>
      <div className={wrap}>
        {home && (
          <SectionHeading
            label="Newsroom"
            title="News & notices"
            link={{
              href: "/newsroom/",
              text: "Visit the newsroom",
            }}
          />
        )}

        {featured && (
          <article
            data-reveal-card
            className="group mb-10 overflow-hidden rounded-card border border-rule bg-white shadow-card"
          >
            <div className="grid md:grid-cols-2">
              <a
                href={`/newsroom/${featured.slug}/`}
                className="relative isolate block min-h-[250px] overflow-hidden bg-forest md:min-h-[390px]"
              >
                <Photo src={featured.image} alt={featured.title} />

                <span className="absolute left-4 top-4 rounded-control bg-white px-3 py-1.5 text-caption font-bold text-union">
                  Featured story
                </span>
              </a>

              <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
                <span className="text-caption font-bold uppercase tracking-widest text-union">
                  {featured.category}
                </span>

                <h2 className="mt-4 text-section-title font-bold leading-tight tracking-[-0.04em]">
                  {featured.title}
                </h2>

                <p className="mt-4 text-body leading-7 text-muted">
                  {featured.excerpt}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3 text-caption text-muted">
                  <span>{featured.date}</span>
                  <span>•</span>
                  <span>{featured.author}</span>
                </div>

                <a
                  href={`/newsroom/${featured.slug}/`}
                  className={`${primary} mt-7 w-fit`}
                >
                  Read full story
                  <Icon name="arrow" size={17} />
                </a>
              </div>
            </div>
          </article>
        )}

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-caption font-bold uppercase tracking-widest text-union">
                  Latest updates
                </span>

                <h2 className="mt-1 text-section-title font-bold">
                  {home ? "Recent stories" : "From the union"}
                </h2>
              </div>

              {!home && (
                <label className="flex items-center gap-2 rounded-control border border-rule bg-white px-3 py-2.5">
                  <Icon name="search" size={18} />

                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search news..."
                    className="w-full bg-transparent text-body outline-none sm:w-48"
                  />
                </label>
              )}
            </div>

            {!home && (
              <div className="mb-7 flex gap-2 overflow-x-auto pb-2">
                {newsCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-caption font-semibold transition-colors ${
                      activeCategory === category
                        ? "border-union bg-union text-white"
                        : "border-rule bg-white text-muted hover:border-union hover:text-union"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}

            {displayedArticles.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2">
                {displayedArticles.map((article) => (
                  <article
                    key={article.slug}
                    data-reveal-card
                    className="group overflow-hidden rounded-card border border-rule bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <a href={`/newsroom/${article.slug}/`} className="block">
                      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
                        <Photo src={article.image} alt={article.title} />

                        <span className="absolute bottom-3 left-3 rounded-control bg-white px-3 py-1.5 text-caption font-semibold text-union">
                          {article.category}
                        </span>
                      </div>

                      <div className="p-5">
                        <p className="text-caption text-muted">
                          {article.date}
                        </p>

                        <h3 className="mt-3 text-card-title font-bold leading-snug tracking-[-0.025em] group-hover:text-union">
                          {article.title}
                        </h3>

                        <p className="mt-3 line-clamp-3 text-body leading-6 text-muted">
                          {article.excerpt}
                        </p>

                        <span className="mt-5 inline-flex items-center gap-2 text-label font-semibold text-union">
                          Read article
                          <Icon name="arrow" size={16} />
                        </span>
                      </div>
                    </a>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-card border border-rule bg-white px-6 py-14 text-center">
                <Icon
                  name="file-search"
                  size={30}
                  className="mx-auto text-muted"
                />

                <h3 className="mt-4 font-bold">No stories found</h3>

                <p className="mt-2 text-body text-muted">
                  Try another search term or category.
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                  className="mt-4 text-label font-semibold text-union hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}

            {home && (
              <a href="/newsroom/" className={`${outline} mt-8`}>
                Explore all news
                <Icon name="arrow" size={17} />
              </a>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div data-reveal-card className={panel}>
              <span className="text-caption font-bold uppercase tracking-widest text-union">
                Official communications
              </span>

              <h3 className="mt-2 text-card-title font-bold">
                Circulars & notices
              </h3>

              <p className="mt-2 text-body leading-6 text-muted">
                Official announcements, circulars and communications from the
                union.
              </p>

              <div className="mt-5">
                <NoticeList />
              </div>

              <a
                href="/resources/"
                className={`${outline} mt-5 w-full justify-center`}
              >
                View all documents
                <Icon name="arrow" size={17} />
              </a>
            </div>

            <div data-reveal-card className={`${panel} bg-forest! text-white`}>
              <span className="text-caption font-bold uppercase tracking-widest text-[#A9D9BA]">
                Stay informed
              </span>

              <h3 className="mt-3 text-card-title font-bold">
                Follow union developments
              </h3>

              <p className="mt-3 text-body leading-7 text-white/75">
                Keep up with official union news, statements and announcements.
              </p>

              <a
                href="/contact/"
                className="mt-5 inline-flex items-center gap-2 rounded-control bg-white px-4 py-3 text-label font-semibold text-forest hover:bg-mist"
              >
                Contact the union
                <Icon name="arrow" size={17} />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Affiliations() {
  return (
    <section className="border-t border-rule bg-mist py-7 sm:py-9">
      <div
        data-reveal-group
        className={`${wrap} flex min-h-[280px] flex-col justify-end pb-[90px] pt-20 sm:min-h-[240px] sm:pb-[100px] sm:pt-24`}
      >
        <p data-reveal-item className={eyebrow}>
          Proud affiliate of
        </p>
        {[
          {
            name: "Nigeria Labour Congress (NLC)",
            logo: "/nlc_logo.png",
            url: "https://nlcng.org/",
          },
          {
            name: "IndustriALL Global Union",
            logo: "/industriall_logo.jpeg",
            url: "https://www.industriall-union.org/",
          },
        ].map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal-item
            aria-label={`Visit ${item.name} website`}
            className="group flex items-center gap-3 border-rule pb-4 transition-colors hover:border-union lg:border-l lg:pl-7"
          >
            <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border border-union/20 bg-white p-1.5 transition-transform group-hover:scale-105">
              <img
                src={item.logo}
                alt={`${item.name} logo`}
                className="size-full object-contain"
                loading="lazy"
              />
            </span>

            <div className="min-w-0">
              <p className="font-display text-[18px] font-bold tracking-[-0.025em] text-forest group-hover:text-union">
                {item.name}
              </p>
              <span className="mt-1 inline-flex items-center gap-1 text-xs text-muted">
                Visit website
                <Icon name="arrow-up-right" size={13} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className={`${wrap} grid gap-8 py-10 sm:py-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <Brand inverse />
          <p className="mt-4 max-w-sm text-label leading-relaxed text-[#c4d9cf]">
            {unionName}
          </p>
        </div>
        <nav aria-label="Footer sitemap" className="lg:col-span-5">
          <h2 className="mb-2 text-body font-bold">Explore the website</h2>
          <div className="grid grid-cols-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-11 items-center pr-2 text-label text-[#d7e9df] hover:underline"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
        <div className="lg:col-span-3">
          <h2 className="mb-2 text-body font-bold">National Secretariat</h2>
          <p className="text-label leading-relaxed text-[#d7e9df]">
            NUCFRLANMPE House, NUCFRLANMPE Close, Off Ijoko Road, Sango Ota,
            <br />
            Ogun State, Nigeria.
          </p>
          <a
            className="inline-flex min-h-11 items-center gap-2 text-label font-semibold underline underline-offset-4"
            href="/contact/"
          >
            Contact the union
            <Icon name="arrow" size={16} />
          </a>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div
          className={`${wrap} flex flex-wrap items-center justify-between gap-x-4 py-2 text-label text-[#d7e9df]`}
        >
          <p>NUCFRLANMPE · Peace and Labour Justice</p>
          <div className="flex gap-5">
            <a
              className="inline-flex min-h-11 items-center hover:underline"
              href="/accessibility/"
            >
              Accessibility
            </a>
            <a
              className="inline-flex min-h-11 items-center hover:underline"
              href="/privacy/"
            >
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <Actions overlap />
      <Stats />
      <section className={`${wrap} py-12 sm:pt-32 sm:pb-16 `} id="sectors">
        <SectionHeading
          label="Our sectors"
          title="Five industries. One union."
          copy="Explore the industries represented by NUCFRLANMPE."
        />
        <SectorCards />
      </section>
      <Leadership />
      <Newsroom home />
      <Affiliations />
    </>
  );
}

function PageIntro({
  title,
  label,
  copy,
}: {
  title: string;
  label: string;
  copy?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-white">
      <svg
        className="pointer-events-none absolute right-0 top-0 -z-10 h-full w-[75%] text-[#498760] opacity-60 sm:w-3/5"
        aria-hidden="true"
        viewBox="0 0 480 300"
        preserveAspectRatio="xMaxYMid slice"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M480 24 105 300M480 56 149 300M480 88 193 300M480 120 237 300M480 152 281 300M480 184 325 300M480 216 369 300M480 248 413 300" />
        </g>
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-forest via-forest/95 to-transparent"
      />

      <div className={`${wrap} py-9 sm:py-14 lg:py-16`}>
        <a
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-[#c7e4d2] transition-colors hover:text-white"
        >
          <Icon name="chevron-left" size={16} />
          Home
        </a>

        <p
          data-reveal-card
          className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#aed7bd]"
        >
          {label}
        </p>

        <h1
          data-reveal-card
          className="mt-3 max-w-4xl break-words font-display text-[clamp(2.4rem,6vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.055em]"
        >
          {title}
        </h1>

        {copy && (
          <p
            data-reveal-card
            className="mt-5 max-w-2xl text-sm leading-7 text-[#e0eee5] sm:text-base sm:leading-8"
          >
            {copy}
          </p>
        )}

        <div className="mt-8 h-1 w-14 rounded-full bg-[#8bc9a2]" />
      </div>
    </section>
  );
}

function Reading({
  children,
  maxWidth = "70%",
}: {
  children: ReactNode;
  maxWidth?: number | string;
}) {
  return (
    <div className={`${wrap} py-9 sm:py-12`}>
      <div className="grid gap-5" style={{ maxWidth, width: "100%" }}>
        {children}
      </div>
    </div>
  );
}

function BranchFinder() {
  const [searched, setSearched] = useState(false);
  const [location, setLocation] = useState("");
  const [sector, setSector] = useState("");
  return (
    <>
      <PageIntro
        title="Find my branch"
        label="Branches & zones"
        copy="Search by workplace location and industry to find a branch or zone."
      />
      <Reading>
        <form
          data-reveal-card
          className={`${panel} grid gap-4`}
          onSubmit={(event) => {
            event.preventDefault();
            setSearched(true);
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-label font-semibold">
              Town or state
              <input
                className={field}
                type="search"
                placeholder="Enter a town or state"
                value={location}
                onChange={(event) => {
                  setLocation(event.target.value);
                  setSearched(false);
                }}
              />
            </label>
            <label className="grid gap-2 text-label font-semibold">
              Industry
              <select
                className={field}
                value={sector}
                onChange={(event) => {
                  setSector(event.target.value);
                  setSearched(false);
                }}
              >
                <option value="">All industries</option>
                {sectors.map((item) => (
                  <option key={item.slug}>{item.name}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className={primary}>
              <Icon name="search" size={17} />
              Find branches
            </button>
            {(location || sector || searched) && (
              <button
                type="button"
                className={outline}
                onClick={() => {
                  setLocation("");
                  setSector("");
                  setSearched(false);
                }}
              >
                Clear filters
              </button>
            )}
          </div>
        </form>
        <div data-reveal-card aria-live="polite" className={panel}>
          <h2 className="text-card-title font-bold">
            {searched ? "No branch records available" : "Branch directory"}
          </h2>
          <p className="mt-2 text-body leading-relaxed text-muted">
            {searched && (location.trim() || sector)
              ? `No published records for ${[location.trim(), sector].filter(Boolean).join(" · ")}. `
              : ""}
            The branch and zone directory has not been published. Ogun State is
            the location of the National Secretariat, not a branch result.
          </p>
          <a href="/contact/" className={`${outline} mt-4`}>
            Secretariat contact information
            <Icon name="arrow" size={17} />
          </a>
        </div>
      </Reading>
    </>
  );
}

function MemberForm({ verify = false }: { verify?: boolean }) {
  const [result, setResult] = useState("");
  const [show, setShow] = useState(false);
  const title = verify ? "Verify membership" : "Member login";
  return (
    <>
      <PageIntro
        title={title}
        label="Member services"
        copy={
          verify
            ? "Check the status of your union membership."
            : "Access the member area with your membership credentials."
        }
      />
      <Reading>
        <form
          data-reveal-card
          className={`${panel} grid gap-4`}
          onSubmit={(event) => {
            event.preventDefault();
            setShow(false);
            event.currentTarget.reset();
            setResult(
              verify
                ? "We couldn’t verify the membership number. The membership register is not connected to this preview."
                : "We couldn’t sign you in. Member accounts are not connected to this preview. No credentials were sent or saved.",
            );
          }}
        >
          <p
            id="preview-form-note"
            className="rounded-control bg-mist p-3 text-label text-forest"
          >
            <strong>Preview only.</strong> Use sample details, not your real
            membership number or password.
          </p>
          <label className="grid gap-2 text-label font-semibold">
            Membership number
            <input
              className={field}
              required
              autoComplete="off"
              aria-describedby="preview-form-note"
              placeholder="Enter a sample membership number"
            />
          </label>
          {!verify && (
            <div className="grid gap-2">
              <label
                htmlFor="preview-password"
                className="text-label font-semibold"
              >
                Password
              </label>
              <div className="flex flex-wrap gap-2 sm:flex-nowrap">
                <input
                  id="preview-password"
                  className={field}
                  type={show ? "text" : "password"}
                  required
                  autoComplete="off"
                  aria-describedby="preview-form-note"
                  placeholder="Enter a sample password"
                />
                <button
                  type="button"
                  className={outline}
                  aria-controls="preview-password"
                  aria-pressed={show}
                  onClick={() => setShow(!show)}
                >
                  {show ? "Hide password" : "Show password"}
                </button>
              </div>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <button className={primary}>
              <Icon name={verify ? "shield" : "lock"} size={17} />
              {verify ? "Check membership" : "Sign in"}
            </button>
            {!verify && (
              <button
                type="button"
                className={outline}
                onClick={() =>
                  setResult(
                    "Password reset is not available in this preview. Use the union’s approved support channel when it is published.",
                  )
                }
              >
                Forgot password?
              </button>
            )}
          </div>
          {result && (
            <p
              role="status"
              className="rounded-control border border-rule p-3 text-label font-medium text-forest"
            >
              {result}
            </p>
          )}
        </form>
      </Reading>
    </>
  );
}

function Resources() {
  const [filter, setFilter] = useState("");
  const items = notices.filter((notice) => !filter || notice.type === filter);
  return (
    <>
      <PageIntro
        title="Circulars & agreements"
        label="Resources"
        copy="Find union circulars, official notices and agreements in one place."
      />
      <Reading>
        <div data-reveal-card className={panel}>
          <label className="grid max-w-xs gap-2 text-label font-semibold">
            Document type
            <select
              className={field}
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              <option value="">All document types</option>
              {notices.map((item) => (
                <option key={item.type}>{item.type}</option>
              ))}
            </select>
          </label>
          <p aria-live="polite" className="mt-4 text-label text-muted">
            No files are published. Showing {items.length}{" "}
            {items.length === 1 ? "placeholder" : "placeholders"} for this
            filter.
          </p>
          <NoticeList items={items} />
        </div>
      </Reading>
    </>
  );
}

function Inner({ path }: { path: string }) {
  if (path === "/about/")
    return (
      <>
        <PageIntro
          title="About the union"
          label="Who we are · Our history · Our purpose"
          copy="A national voice for workers in Nigeria's chemical, footwear, rubber, leather and non-metallic products industries, united by the principles of peace and labour justice."
        />

        <Reading maxWidth={"100%"}>
          <section data-reveal-card className={`${panel} mb-6`}>
            <p className="text-label font-bold uppercase tracking-widest text-union">
              Who we are
            </p>

            <h2 className="mt-3 text-section-title font-bold tracking-tight">
              One union. Five industries. A shared purpose.
            </h2>

            <p className="mt-4 text-body leading-relaxed text-muted">
              The National Union of Chemical, Footwear, Rubber, Leather and
              Non-Metallic Products Employees (NUCFRLANMPE) is a national trade
              union representing workers across five interconnected industrial
              sectors in Nigeria.
            </p>

            <p className="mt-4 text-body leading-relaxed text-muted">
              The union exists to promote the welfare, interests and collective
              representation of workers, while advancing the principles of
              fairness, dignity, solidarity and justice in the world of work.
            </p>

            <p className="mt-4 text-body leading-relaxed text-muted">
              Guided by its motto, "Peace and Labour Justice", NUCFRLANMPE
              recognises the importance of constructive industrial relations,
              responsible representation and the protection of workers'
              legitimate interests.
            </p>

            <a href="/sectors/" className={`${outline} mt-5`}>
              Explore our five industries
              <Icon name="arrow" size={17} />
            </a>
          </section>

          <section data-reveal-card className={`${panel} mb-6`}>
            <p className="text-label font-bold uppercase tracking-widest text-union">
              Our history
            </p>

            <h2 className="mt-3 text-section-title font-bold tracking-tight">
              Built on unity. Established in 1996.
            </h2>

            <p className="mt-4 text-body leading-relaxed text-muted">
              The history of NUCFRLANMPE is rooted in the coming together of
              organised labour interests within Nigeria's industrial workforce.
            </p>

            <p className="mt-4 text-body leading-relaxed text-muted">
              In 1996, the union was established through the merger of two
              existing trade unions. This merger brought the represented
              industrial interests together under one national union, creating a
              unified structure for collective representation and engagement.
            </p>

            <p className="mt-4 text-body leading-relaxed text-muted">
              Since its formation, the union's institutional identity has
              centred on representing workers in the chemical, footwear, rubber,
              leather and non-metallic products industries.
            </p>

            <p className="mt-4 text-body leading-relaxed text-muted">
              Today, NUCFRLANMPE maintains its National Secretariat in Ogun
              State and is affiliated with the Nigeria Labour Congress (NLC) and
              IndustriALL Global Union.
            </p>

            <div className="mt-7 border-l-2 border-union pl-5">
              <p className="text-2xl font-bold text-union">1996</p>
              <p className="mt-1 text-label font-semibold">
                Establishment of NUCFRLANMPE
              </p>
              <p className="mt-2 text-small leading-relaxed text-muted">
                Formed through the merger of two trade unions.
              </p>
            </div>
          </section>

          <section data-reveal-card className={`${panel} mb-6`}>
            <p className="text-label font-bold uppercase tracking-widest text-union">
              Our aims and objectives
            </p>

            <h2 className="mt-3 text-section-title font-bold tracking-tight">
              Advancing workers' interests and welfare.
            </h2>

            <p className="mt-4 text-body leading-relaxed text-muted">
              NUCFRLANMPE's work is guided by the broader principles of
              organised labour, workers' welfare, collective representation and
              industrial justice.
            </p>

            <div data-reveal-group className="mt-7 grid gap-6 sm:grid-cols-2">
              {[
                {
                  number: "01",
                  title: "Protect workers' rights",
                  copy: "Promote the protection of workers' legitimate rights, dignity and interests across the industries represented by the union.",
                },
                {
                  number: "02",
                  title: "Promote workers' welfare",
                  copy: "Advance the economic, social and general welfare of members through responsible representation and collective engagement.",
                },
                {
                  number: "03",
                  title: "Encourage fair labour practices",
                  copy: "Promote fairness, equity, respect and justice in employment relationships and workplace practices.",
                },
                {
                  number: "04",
                  title: "Strengthen collective representation",
                  copy: "Provide a collective voice for workers and encourage constructive engagement between employees and employers.",
                },
                {
                  number: "05",
                  title: "Promote industrial peace",
                  copy: "Encourage dialogue, mutual understanding and peaceful resolution of workplace disputes.",
                },
                {
                  number: "06",
                  title: "Build worker solidarity",
                  copy: "Strengthen unity, cooperation and mutual support among workers across the five represented industries.",
                },
                {
                  number: "07",
                  title: "Encourage capacity development",
                  copy: "Support workers' access to relevant education, information, training and opportunities for professional development.",
                },
                {
                  number: "08",
                  title: "Advance labour cooperation",
                  copy: "Maintain constructive relationships with relevant labour organisations and institutions at national and international levels.",
                },
              ].map((item) => (
                <article
                  key={item.number}
                  data-reveal-item
                  className="flex gap-4"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-control bg-mist text-label font-bold text-union">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="font-bold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-small leading-relaxed text-muted">
                      {item.copy}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            data-reveal-card
            className="relative isolate overflow-hidden rounded-card bg-forest px-6 py-10 text-white sm:px-10 sm:py-14"
          >
            <p className="text-label font-bold uppercase tracking-widest text-[#aed7bd]">
              Our guiding principle
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Peace and Labour Justice.
            </h2>

            <p className="mt-4 max-w-xl text-body leading-relaxed text-[#eaf5ef]">
              A commitment to fairness, dignity, solidarity and constructive
              industrial relations in the pursuit of a better working
              environment for all.
            </p>
          </section>
        </Reading>

        <Leadership />
        <Affiliations />
      </>
    );

  if (path === "/sectors/")
    return (
      <>
        <PageIntro
          title="Five industries. One union."
          label="Our sectors"
          copy="Representing workers across five industries. Explore the sectors that make up our union."
        />

        <section className="bg-[#f7f9f6]">
          <div className={`${wrap} py-12 sm:py-16`}>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#007A3D]">
                  Our industries
                </p>

                <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.04em] text-[#102b1d] sm:text-3xl">
                  Explore our sectors
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#68776d]">
                  Discover the five industries represented by NUCFRLANMPE.
                </p>
              </div>

              <span className="text-sm font-semibold text-[#007A3D]">
                05 Industries
              </span>
            </div>

            <SectorCards />
          </div>
        </section>
      </>
    );

  const sector = sectors.find((item) => path === `/sectors/${item.slug}/`);

  if (sector)
    return (
      <>
        <PageIntro
          title={sector.name}
          label="Our sectors"
          copy={sector.description}
        />

        <Reading maxWidth={"100%"}>
          <div className="space-y-8">
            <section data-reveal-card className={panel}>
              <div className="flex items-center gap-3">
                <span className="grid size-12 shrink-0 place-items-center rounded-control bg-mist text-union">
                  <Icon name={sector.icon} size={25} />
                </span>

                <div>
                  <span className="text-caption uppercase tracking-wider text-muted">
                    Industry profile
                  </span>
                  <h2 className="text-card-title font-bold">
                    About the {sector.name} sector
                  </h2>
                </div>
              </div>

              <p className="mt-5 max-w-3xl text-body leading-7 text-muted">
                {sector.overview}
              </p>

              <div className="mt-6">
                <h3 className="font-bold text-heading">
                  Key industrial activities
                </h3>

                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {sector.activities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-3 rounded-control bg-mist p-3 text-body"
                    >
                      <Icon
                        name="check"
                        size={17}
                        className="mt-0.5 shrink-0 text-union"
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section data-reveal-card className={panel}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="text-caption font-semibold uppercase tracking-wider text-union">
                    Industry directory
                  </span>

                  <h2 className="mt-2 text-section-title font-bold">
                    Companies in the {sector.name} sector
                  </h2>

                  <p className="mt-2 max-w-2xl text-body text-muted">
                    An initial directory of identified companies and industrial
                    operators in this sector.
                  </p>
                </div>

                <span className="w-fit rounded-full bg-mist px-3 py-2 text-caption font-semibold text-union">
                  {sector.companies.length} listed
                </span>
              </div>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[650px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-rule bg-mist">
                      <th className="p-4 text-caption font-semibold">
                        Company
                      </th>
                      <th className="p-4 text-caption font-semibold">
                        Location
                      </th>
                      <th className="p-4 text-caption font-semibold">
                        Products / Activities
                      </th>
                      <th className="p-4 text-caption font-semibold">
                        Website
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {sector.companies.map((company) => (
                      <tr
                        key={company.name}
                        className="border-b border-rule last:border-0 hover:bg-mist/50"
                      >
                        <td className="p-4 align-top">
                          <span className="font-semibold text-heading">
                            {company.name}
                          </span>
                        </td>

                        <td className="p-4 align-top text-body text-muted">
                          {company.location}
                        </td>

                        <td className="p-4 align-top text-body text-muted">
                          {company.products}
                        </td>

                        <td className="p-4 align-top">
                          {company.website ? (
                            <a
                              href={company.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-caption font-semibold text-union hover:underline"
                            >
                              Visit website
                              <Icon name="external-link" size={13} />
                            </a>
                          ) : (
                            <span className="text-caption text-muted">
                              Not available
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-4 text-caption leading-6 text-muted">
                This directory is indicative and does not constitute an official
                list of NUCFRLANMPE members or affiliated workplaces. Company
                details should be verified before publication.
              </p>
            </section>

            <section data-reveal-card className={`${panel} bg-mist`}>
              <div className="max-w-2xl">
                <span className="text-caption font-semibold uppercase tracking-wider text-union">
                  Worker support
                </span>

                <h2 className="mt-2 text-section-title font-bold">
                  Working in the {sector.name} industry?
                </h2>

                <p className="mt-3 text-body leading-7 text-muted">
                  Find your nearest union branch, access relevant resources and
                  learn more about the services available to workers in your
                  industry.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <a href="/branches/" className={primary}>
                    Find my branch
                    <Icon name="arrow" size={17} />
                  </a>

                  <a href="/resources/" className={outline}>
                    Browse documents
                  </a>

                  <a href="/member-services/" className={outline}>
                    Member services
                  </a>
                </div>
              </div>
            </section>
          </div>
        </Reading>
      </>
    );

  if (path === "/branches/") return <BranchFinder />;
  if (path === "/member-login/") return <MemberForm />;
  if (path === "/verify/") return <MemberForm verify />;
  if (path === "/resources/") return <Resources />;
  if (path === "/member-services/")
    return (
      <>
        <PageIntro
          title="Member services"
          label="For workers"
          copy="Find practical support for your membership and your workplace."
        />
        <div className="py-10 sm:py-14">
          <Actions />
          <div className={`${wrap} mt-6`}>
            <a href="/member-login/" className={primary}>
              <Icon name="user" size={17} />
              Member login
            </a>
          </div>
        </div>
      </>
    );
  if (path === "/newsroom/")
    return (
      <>
        <PageIntro
          title="Newsroom"
          label="News & notices"
          copy="Find union statements, news and official notices."
        />
        <div className="pt-9">
          <Newsroom />
        </div>
      </>
    );
  if (path === "/newsroom/featured/")
    return (
      <>
        <PageIntro
          title="[PLACEHOLDER] Featured story headline"
          label="Newsroom · Featured story"
          copy="[PLACEHOLDER] Publication date"
        />
        <Reading>
          <article
            data-reveal-card
            className="overflow-hidden rounded-card border border-rule bg-white"
          >
            <div className="relative isolate aspect-[2.2] bg-forest">
              <Photo
                src="/union-news.webp"
                alt="Illustrative view of a factory floor"
                eager
              />
              <span className="absolute bottom-3 left-3 rounded-control bg-forest px-2 py-1 text-caption font-semibold text-white">
                [PLACEHOLDER] Illustrative photo
              </span>
            </div>
            <div className="p-5 sm:p-8">
              <p className="text-body text-muted">
                [PLACEHOLDER] Article summary and approved article text.
              </p>
              <a className={`${outline} mt-6`} href="/newsroom/">
                <Icon name="left" size={17} />
                Back to the newsroom
              </a>
            </div>
          </article>
        </Reading>
      </>
    );
  if (path === "/report/")
    return (
      <>
        <PageIntro
          title="Report a workplace issue"
          label="Workplace support"
          copy="Find out where to raise a workplace concern."
        />
        <Reading>
          <article data-reveal-card className={panel}>
            <h2 className="text-card-title font-bold">Before you report</h2>
            <p className="mt-2 text-body leading-relaxed text-muted">
              If anyone is in immediate danger, follow your workplace emergency
              procedures. This website does not receive reports. Do not enter
              sensitive personal or workplace details here.
            </p>
            <p className="mt-4 border-l-4 border-urgent pl-3 text-body font-semibold">
              [PLACEHOLDER] Approved reporting channel and instructions.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href="/branches/" className={danger}>
                Find my branch
                <Icon name="arrow" size={17} />
              </a>
              <a href="/contact/" className={outline}>
                Secretariat contact information
              </a>
            </div>
          </article>
        </Reading>
      </>
    );
  if (path === "/contact/")
    return (
      <>
        <PageIntro
          title="Contact the union"
          label="National Secretariat"
          copy="The National Secretariat is in Ogun State."
        />
        <Reading>
          <dl data-reveal-card className={`${panel} grid gap-4`}>
            {[
              ["Street address", "[PLACEHOLDER] Street address"],
              ["Telephone", "[PLACEHOLDER] Phone number"],
              ["Email", "[PLACEHOLDER] Email address"],
              ["Office hours", "[PLACEHOLDER] Office hours"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-label font-bold text-union">{label}</dt>
                <dd className="mt-1 text-body">{value}</dd>
              </div>
            ))}
          </dl>
        </Reading>
      </>
    );
  if (path === "/privacy/" || path === "/accessibility/") {
    const privacy = path === "/privacy/";
    return (
      <>
        <PageIntro
          title={privacy ? "Privacy" : "Accessibility"}
          label="About this website"
        />
        <Reading>
          <div data-reveal-card className={panel}>
            <p className="text-body leading-relaxed text-muted">
              {privacy
                ? "This preview does not send or save form entries. Do not enter real credentials or personal details."
                : "Use the skip link to jump to the main content. The homepage carousel has manual controls and stays still by default when reduced motion is enabled."}
            </p>
            <p className="mt-4 text-body text-muted">
              {privacy
                ? "[PLACEHOLDER] Approved privacy notice and privacy contact."
                : "[PLACEHOLDER] Approved accessibility statement and feedback contact."}
            </p>
          </div>
        </Reading>
      </>
    );
  }
  return (
    <>
      <PageIntro
        title="Page not found"
        label="Website help"
        copy="This page may have moved or the address may be incorrect."
      />
      <Reading>
        <a href="/" className={`${primary} w-fit`}>
          Go to the homepage
          <Icon name="arrow" size={17} />
        </a>
      </Reading>
    </>
  );
}

export default function App({ path }: { path?: string }) {
  const appRef = useRef<HTMLDivElement>(null);
  const source =
    path ?? (typeof window === "undefined" ? "/" : window.location.pathname);
  const current = source.endsWith("/") ? source : `${source}/`;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal-card]").forEach((el) => {
          gsap.from(el, {
            y: 32,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        gsap.utils
          .toArray<HTMLElement>("[data-reveal-group]")
          .forEach((group) => {
            const items = group.querySelectorAll("[data-reveal-item]");
            if (!items.length) return;
            gsap.from(items, {
              y: 20,
              opacity: 0,
              duration: 0.55,
              stagger: 0.09,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: group,
                start: "top 85%",
                once: true,
              },
            });
          });
      });

      return () => mm.revert();
    },
    { scope: appRef, dependencies: [current] },
  );

  return (
    <div ref={appRef}>
      <Header path={current} />
      <main id="main" tabIndex={-1} className="scroll-mt-32">
        {current === "/" ? <Home /> : <Inner path={current} />}
      </main>
      <Footer />
    </div>
  );
}
