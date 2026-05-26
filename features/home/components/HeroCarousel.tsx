'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [isAutoplay, setIsAutoplay] = useState(true)

  const heroImages = [
    {
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=85',
      alt: 'Construction workers on building site',
    },
    {
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2000&q=85',
      alt: 'Cranes on construction site',
    },
    {
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2000&q=85',
      alt: 'Construction engineer on site',
    },
    {
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85',
      alt: 'Modern commercial building',
    },
    {
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=2000&q=85',
      alt: 'Engineer reviewing plans',
    },
  ]

  useEffect(() => {
    if (!isAutoplay) return

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoplay, heroImages.length])

  const next = () => {
    setCurrent((prev) => (prev + 1) % heroImages.length)
    setIsAutoplay(false)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + heroImages.length) % heroImages.length)
    setIsAutoplay(false)
  }

  return (
    <div className="relative w-full h-screen pt-20 overflow-hidden group">
      {/* Hero Images */}
      <div className="absolute inset-0 pt-20">
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === current ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={img.image}
              alt={img.alt}
              fill
              className="object-cover"
              priority={index === 0}
              unoptimized
            />
          </div>
        ))}
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 pt-20 bg-black/50" />

      {/* Content - Centered */}
      <div className="relative h-full pt-20 flex flex-col justify-center items-center max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          {/* Small Label */}
          <div className="mb-6 md:mb-8">
            <span className="inline-block bg-accent text-accent-foreground px-4 py-1.5 text-sm font-semibold rounded-sm uppercase tracking-wider">
              Featured Project
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="hero-title text-white mb-4 md:mb-6 animate-fade-in-up">
            Building Landmarks That Shape Tomorrow
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-white/90 mb-8 md:mb-12 max-w-xl mx-auto leading-relaxed animate-fade-in-up animation-delay-100">
            AtlasBuild Group delivers commercial, residential, infrastructure, and industrial projects with precision, safety, and world-class execution.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-10 md:mb-16 w-full max-w-2xl mx-auto text-center">
            <div className="animate-fade-in-up animation-delay-200">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">25+</div>
              <div className="text-sm text-white/80 font-medium">Years Experience</div>
            </div>
            <div className="animate-fade-in-up animation-delay-200">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">420+</div>
              <div className="text-sm text-white/80 font-medium">Projects</div>
            </div>
            <div className="animate-fade-in-up animation-delay-200">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">18</div>
              <div className="text-sm text-white/80 font-medium">Countries</div>
            </div>
            <div className="animate-fade-in-up animation-delay-200">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">$2.5B</div>
              <div className="text-sm text-white/80 font-medium">Project Value</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-300">
            <Link
              href="/contact"
              className="btn-primary bg-accent text-accent-foreground hover:opacity-90 transition-opacity"
            >
              Request a Quote
            </Link>
            <Link
              href="/projects"
              className="btn-outline border-2 border-white text-white hover:bg-white/10 transition-colors"
            >
              View Projects
            </Link>
          </div>
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="absolute bottom-8 left-6 sm:left-8 lg:left-10 right-6 sm:right-8 lg:right-10 flex items-center justify-between z-10">
        {/* Slide Indicators */}
        <div className="flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrent(index)
                setIsAutoplay(false)
              }}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === current
                  ? 'w-8 bg-accent'
                  : 'w-2 bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex gap-3">
          <button
            onClick={prev}
            className="p-2 rounded-sm bg-white/20 hover:bg-white/30 text-white transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="p-2 rounded-sm bg-white/20 hover:bg-white/30 text-white transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white/60 z-10">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  )
}
