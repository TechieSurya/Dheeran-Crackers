import React from "react";
import {
  Sparkles,
  Baby,
  HeartHandshake,
  PartyPopper,
  Star,
} from "lucide-react";

import image1 from "../../assets/img1.jfif";
import image2 from "../../assets/img2.jfif";
import image3 from "../../assets/img6.jfif";
import image4 from "../../assets/img7.jfif";
import image5 from "../../assets/img5.jfif";

import { Link } from "react-router-dom";


const collections = [
  {
    id: "diwali-family",
    title: "Diwali Family Packs",
    subtitle: "Big value combos for the whole family",
    label: "Festival Special",
    icon: Sparkles,
    href: "/collections/diwali-family-packs",
    img: image1,
  },
  {
    id: "kids-sparklers",
    title: "Children's Sparklers",
    subtitle: "Kids-safe, low-noise fun",
    label: "Kids-safe",
    icon: Baby,
    href: "/collections/children-sparklers",
    img: image2,
  },
  {
    id: "wedding-range",
    title: "Wedding Range",
    subtitle: "Sangeet, reception & baraat ready",
    label: "Wedding Collection",
    icon: HeartHandshake,
    href: "/collections/wedding-range",
    img: image3,
  },
  {
    id: "party-night",
    title: "Party & Events",
    subtitle: "Birthdays, anniversaries & more",
    label: "Event Ready",
    icon: PartyPopper,
    href: "/collections/party-events",
    img: image4,
  },
  {
    id: "premium-show",
    title: "Premium Show Packs",
    subtitle: "Curated for grand celebrations",
    label: "Premium",
    icon: Star,
    href: "/collections/premium-show-packs",
    img: image5,
  },
];

export default function CollectionsByOccasion() {
  // split into top 3 and remainder
  const top = collections.slice(0, 3);
  const rest = collections.slice(3);

  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-8 py-10 bg-gradient-to-b 
    from-[#FFE8E8] via-orange-50/40 to-white font-family"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading (centered) + right-side pill */}
        <div className="relative mb-6">
          {/* Centered title block */}
          <div className="text-center">
            <p
              className="inline-block px-6 py-2 rounded-full text-sm font-bold mb-4 
              shadow-sm border border-red-300 bg-red-100 uppercase tracking-[0.25em]
              text-blue-800"
            >
              Collections by Occasion
            </p>

            <h2
              className="text-2xl md:text-4xl py-2 font-extrabold tracking-tight
              bg-gradient-to-r from-red-600 via-red-500 to-yellow-500
              bg-clip-text text-transparent drop-shadow-md"
            >
              Shop by Celebration Type
            </h2>

            <p className="text-gray-700 mt-3 text-md font-medium mx-auto max-w-2xl">
              Discover handpicked cracker sets designed for birthdays, weddings,
              festivals, and more. Your ideal celebration-ready collection is
              just a click away.
            </p>
          </div>

          {/* Right-side pill — visible on sm+ screens, falls under heading on xs */}
          <div
            className="absolute right-0 top-4 hidden sm:flex items-center 
            gap-2 rounded-full border border-amber-200 bg-white/80 px-3 py-1 
            text-[11px] sm:text-xs text-slate-700 shadow-sm mt-14 "
          >
            <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            <span>Tap a card to view filtered products</span>
          </div>

          {/* For very small screens show the pill centered below the heading */}
          <div className="mt-4 flex sm:hidden justify-center">
            <div
              className="inline-flex items-center gap-2 rounded-full
             border border-amber-200 bg-white/80 px-3 py-1 text-[11px]
              text-slate-700 shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              <span>Tap a card to view filtered products</span>
            </div>
          </div>
        </div>

        {/* TOP ROW: first 3 cards in a 3-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {top.map((col) => {
            const Icon = col.icon;
            return (
              <Link
                key={col.id}
                to="/products"
                onClick={() =>
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }
                className="group relative overflow-hidden rounded-2xl border border-amber-100 shadow-sm hover:shadow-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 h-44"
                aria-label={`View ${col.title}`}
              >
                <img
                  src={col.img}
                  alt={col.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/45 transition-opacity" />
                <div className="relative p-4 sm:p-5 flex flex-col gap-2 h-full text-white">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center justify-center rounded-2xl bg-white/20 p-2">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <div>
                        <p className="inline-flex items-center text-[11px] font-medium text-white/90 bg-white/10 rounded-full px-2 py-0.5 mb-1">
                          {col.label}
                        </p>
                        <h3 className="text-sm sm:text-base font-semibold leading-snug drop-shadow">
                          {col.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-white/90 max-w-xs line-clamp-3">
                    {col.subtitle}
                  </p>
                  <div className="mt-auto flex items-center justify-between text-[12px] sm:text-sm text-white/90">
                    <span className="font-medium">View {col.title}</span>
                    <span className="translate-x-0 group-hover:translate-x-1 transition-transform">
                      ➜
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* BOTTOM ROW: remaining cards centered (flex) */}
        {/* BOTTOM ROW: remaining cards responsive like top row */}
        {rest.length > 0 && (
          <div
            className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4
   sm:gap-5 place-items-center"
          >
            {rest.map((col) => {
              const Icon = col.icon;
              return (
                <Link
                  key={col.id}
                  to="/products"
                  onClick={() =>
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }
                  className="group relative overflow-hidden rounded-2xl border
            border-amber-100 shadow-sm hover:shadow-lg transition-all 
            duration-300 focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-amber-400 h-44 w-full max-w-[420px]"
                >
                  <img
                    src={col.img}
                    alt={col.title}
                    className="absolute inset-0 w-full h-full object-cover 
              group-hover:scale-105 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/45 transition-opacity" />

                  <div className="relative p-4 sm:p-5 flex flex-col gap-2 h-full text-white">
                    <div className="flex items-center gap-3">
                      <div
                        className="inline-flex items-center justify-center rounded-2xl 
                bg-white/20 p-2"
                      >
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>

                      <div>
                        <p
                          className="inline-flex items-center text-[11px] font-medium 
                  text-white/90 bg-white/10 rounded-full px-2 py-0.5 mb-1"
                        >
                          {col.label}
                        </p>

                        <h3
                          className="text-sm sm:text-base font-semibold 
                  leading-snug drop-shadow"
                        >
                          {col.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-white/90 max-w-xs line-clamp-3">
                      {col.subtitle}
                    </p>

                    <div
                      className="mt-auto flex items-center justify-between 
              text-[12px] sm:text-sm text-white/90"
                    >
                      <span className="font-medium">View {col.title}</span>
                      <span
                        className="translate-x-0 group-hover:translate-x-1 
                transition-transform"
                      >
                        ➜
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
