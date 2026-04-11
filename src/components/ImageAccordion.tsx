'use client';

import React, { useState } from 'react';

// --- Data for the image accordion ---
const accordionItems = [
  {
    id: 1,
    title: 'Opensource',
    imageUrl: '/Opensource.png',
    overlay: 'bg-black/20',
    textColor: 'text-white',
  },
  {
    id: 2,
    title: 'Educational',
    imageUrl: '/Educational.jpeg',
    overlay: 'bg-black/20',
    textColor: 'text-white',
  },
  {
    id: 3,
    title: 'Empowering',
    imageUrl: '/Empowering.jpg',
    overlay: 'bg-black/20',
    textColor: 'text-white',
  },
  {
    id: 4,
    title: 'Underserved Focus',
    imageUrl: '/Underserved-Focus.jpeg',
    overlay: 'bg-black/20',
    textColor: 'text-white',
  },
  {
    id: 5,
    title: 'Non-Profit',
    imageUrl: '/Non-Profit.jpg',
    overlay: '',
    textColor: 'text-black',
  },
];

// --- Accordion Item Component ---
const AccordionItem = ({ item, isActive, onMouseEnter }: { item: typeof accordionItems[0]; isActive: boolean; onMouseEnter: () => void; }) => {
  return (
    <div
      className={`
        relative h-[450px] rounded-2xl overflow-hidden cursor-pointer
        transition-all duration-700 ease-in-out
        ${isActive ? 'w-[600px]' : 'w-[60px]'}
      `}
      onMouseEnter={onMouseEnter}
    >
      {/* Background Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.imageUrl}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover"
        onError={(e) => { (e.target as HTMLImageElement).onerror = null; (e.target as HTMLImageElement).src = 'https://placehold.co/400x450/2d3748/ffffff?text=Image+Error'; }}
      />
      {/* Dark overlay for better text readability */}
      <div className={`absolute inset-0 ${item.overlay}`}></div>

      {/* Caption Text */}
      <span
        className={`
          absolute text-lg font-semibold whitespace-nowrap ${item.textColor}
          transition-all duration-300 ease-in-out
          ${
            isActive
              ? 'bottom-6 left-1/2 -translate-x-1/2 rotate-0'
              : 'w-auto text-left bottom-24 left-1/2 -translate-x-1/2 rotate-90'
          }
        `}
      >
        {item.title}
      </span>
    </div>
  );
};


// --- Main Component ---
export function LandingAccordionItem() {
  const [activeIndex, setActiveIndex] = useState(4);

  const handleItemHover = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <div style={{ background: "#FFFBEB" }}>
      <section className="container mx-auto px-4 py-12 md:py-24">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">

          {/* Left Side: Text Content */}
          <div className="w-full md:w-2/5 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold font-display text-neutral-900 leading-tight tracking-tighter">
              Affordable STEAM Kits for Every Child
            </h1>
            <p className="mt-6 text-lg text-neutral-500 max-w-xl mx-auto md:mx-0">
              StickCraft delivers open-source, 3D-printable learning kits to underserved communities, making hands-on STEAM education accessible to all.
            </p>
            <div className="mt-8">
              <a
                href="#contact"
                className="inline-block font-bold font-display px-8 py-3 rounded-full hover:opacity-85 transition-opacity duration-300"
                style={{ background: "#F5C800", color: "#5a4000" }}
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Right Side: Image Accordion */}
          <div className="w-full md:w-3/5">
            <div className="flex flex-row items-center justify-center gap-4 overflow-x-auto p-4">
              {accordionItems.map((item, index) => (
                <AccordionItem
                  key={item.id}
                  item={item}
                  isActive={index === activeIndex}
                  onMouseEnter={() => handleItemHover(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
