"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const slides = [
  {
    id: 1,
    image: "/hero_shoe_running_1766695659246.png",
    tag: "Just In",
    title: "Vaporfly Next% 3",
    description:
      "The fastest shoe in the world just got faster. Engineered for peak performance.",
    buttonText: "Shop Running",
    href: "/shop?category=Running",
    theme: "dark",
  },
  {
    id: 2,
    image: "/hero_shoe_lifestyle_1766695698889.png",
    tag: "Legacy Collection",
    title: "Air Force 1 '07",
    description:
      "The radiance lives on in the Nike Air Force 1 '07, the b-ball icon that puts a fresh spin on what you know best.",
    buttonText: "Shop Lifestyle",
    href: "/shop?category=Lifestyle",
    theme: "light",
  },
  {
    id: 3,
    image: "/hero_shoe_basketball_1766695676676.png",
    tag: "Pro Series",
    title: "LeBron XXI",
    description:
      "Designed for the next generation of greatness. Lightweight, low-profile, and explosive.",
    buttonText: "Shop Basketball",
    href: "/shop?category=Basketball",
    theme: "dark",
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[600px] md:h-[800px] overflow-hidden bg-zinc-100">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slides[current].image}
            alt={slides[current].tag}
            fill
            className="object-cover"
            priority={true}
          />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
      </AnimatePresence>

      <Container className="relative h-full z-10 flex flex-col justify-center items-start text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-2xl"
          >
            <span className="font-bold uppercase tracking-[0.3em] text-xs md:text-sm mb-4 block text-white/80">
              {slides[current].tag}
            </span>
            <h1
              className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter mb-6 leading-[0.85]"
              dangerouslySetInnerHTML={{ __html: slides[current].title }}
            />
            <p className="text-lg md:text-xl mb-10 font-medium text-white/90 max-w-lg leading-relaxed">
              {slides[current].description}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href={slides[current].href}>
                <Button
                  variant="nike"
                  className="bg-white text-black hover:bg-zinc-200 h-14 px-10 text-base"
                >
                  {slides[current].buttonText}
                </Button>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1 transition-all duration-300 rounded-full ${
                current === i
                  ? "w-12 bg-white"
                  : "w-6 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </Container>

      {/* Side Numbers */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 flex flex-col items-center space-y-4 hidden md:flex">
        <span className="text-sm font-black text-white italic">
          0{current + 1}
        </span>
        <div className="w-px h-20 bg-white/20 relative">
          <motion.div
            className="absolute top-0 w-full bg-white transition-all duration-500"
            animate={{ height: `${((current + 1) / slides.length) * 100}%` }}
          />
        </div>
        <span className="text-sm font-black text-white/20 italic">
          0{slides.length}
        </span>
      </div>
    </section>
  );
}
