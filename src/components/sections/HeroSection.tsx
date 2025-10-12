"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code, Database, Cloud, Lock, Zap, Layers, ChevronLeft, ChevronRight } from 'lucide-react'
import FloatingIcon from '../ui/FloatingIcon'
import Image from 'next/image'


export default function HeroSection() {
    const [text, setText] = useState('')
    const fullText = "Elevate Your Security Experience"
    const words = ['Intuitive', 'Powerful', 'Scalable', 'Secure']
    const [currentWord, setCurrentWord] = useState(0)
    const [currentImageIndex, setCurrentImageIndex] = useState(0)

    // Carousel images - replace these URLs with your own images
    const carouselImages = [
        {
            src: "https://raw.githubusercontent.com/Timvane-coder/MySite-/refs/heads/main/file/IMG-20251012-WA0002.jpg",
            alt: "Security System 1"
        },
        {
            src: "https://raw.githubusercontent.com/Timvane-coder/MySite-/refs/heads/main/file/IMG-20251012-WA0011.jpg",
            alt: "Security System 2"
        },
        {
            src: "https://raw.githubusercontent.com/Timvane-coder/MySite-/refs/heads/main/file/IMG-20251012-WA0004.jpg",
            alt: "Security System 3"
        }
    ]

    useEffect(() => {
        if (text.length < fullText.length) {
            setTimeout(() => {
                setText(fullText.slice(0, text.length + 1))
            }, 100)
        }
    }, [text])

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentWord((prev) => (prev + 1) % words.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [words.length])

    // Auto-advance carousel
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length)
        }, 5000)
        return () => clearInterval(interval)
    }, [carouselImages.length])

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length)
    }

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)
    }

    const onHeroClick = () => {

    };

    return (
        <section id="home" className="relative min-h-screen w-full overflow-hidden bg-[#F0F4F8] text-[#2C3E50] font-sans">
            <div className="absolute inset-0">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E1E8ED" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <FloatingIcon
                icon={Code}
                x={10}
                y={20}
                delay={2.8}
                description="Clean, efficient code architecture"
            />
            <FloatingIcon
                icon={Database}
                x={85}
                y={15}
                delay={3.2}
                description="Robust and scalable database solutions"
            />
            <FloatingIcon
                icon={Cloud}
                x={75}
                y={75}
                delay={3.6}
                description="Cloud-native infrastructure for reliability"
            />
            <FloatingIcon
                icon={Lock}
                x={15}
                y={85}
                delay={4}
                description="Advanced security measures and encryption"
            />
            <FloatingIcon
                icon={Zap}
                x={90}
                y={50}
                delay={4.4}
                description="Lightning-fast response times"
            />
            <FloatingIcon
                icon={Layers}
                x={5}
                y={50}
                delay={4.8}
                description="Flexible, multi-layered API structure"
            />


            <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    className="mb-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.span
                        className="bg-gradient-to-r from-[#3498DB] to-[#2980B9] bg-clip-text text-transparent font-display"
                        whileHover={{ scale: 1.05 }}
                    >
                        Muwale 
                    </motion.span>
                    <motion.span
                        className="text-[#2C3E50] font-display"
                        whileHover={{ scale: 1.05 }}
                    >
                        Security
                    </motion.span>
                </motion.div>

                <motion.h1
                    className="mb-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#2C3E50] max-w-4xl font-display"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    {text}
                </motion.h1>

                <motion.div
                    className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-[#34495E] mb-8 font-display"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                >
                    <span className="mr-2">Discover</span>
                    <span className="inline-block w-32 sm:w-40 text-left">
                        <AnimatePresence mode="wait">
                            <motion.span
                                key={words[currentWord]}
                                className="inline-block text-[#3498DB]"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                            >
                                {words[currentWord]}
                            </motion.span>
                        </AnimatePresence>
                    </span>
                    <span>Security</span>
                </motion.div>

                {/* Image Carousel */}
                <motion.div
                    className="relative w-full max-w-4xl h-64 sm:h-80 md:h-96 mb-8"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 1.3 }}
                >
                    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentImageIndex}
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.5 }}
                                className="relative w-full h-full"
                            >
                                <Image
                                    src={carouselImages[currentImageIndex].src}
                                    alt={carouselImages[currentImageIndex].alt}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#2C3E50]/40 to-transparent" />
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation Buttons */}
                        <button
                            onClick={prevImage}
                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-[#2C3E50] rounded-full p-2 shadow-lg transition-all duration-300 hover:scale-110"
                            aria-label="Previous image"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={nextImage}
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-[#2C3E50] rounded-full p-2 shadow-lg transition-all duration-300 hover:scale-110"
                            aria-label="Next image"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>

                        {/* Dots Indicator */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                            {carouselImages.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentImageIndex(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                        index === currentImageIndex
                                            ? 'bg-white w-8'
                                            : 'bg-white/50 hover:bg-white/80'
                                    }`}
                                    aria-label={`Go to image ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>

                <motion.p
                    className="max-w-2xl text-base sm:text-lg md:text-xl text-[#7F8C8D] leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                >
                    Empower your Events, Homes and Business with our cutting-edge Security solutions. Seamlessly integrate, scale, and transform your Security with unparalleled ease and efficiency.
                </motion.p>

                <motion.div
                    className="mt-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2, duration: 0.8 }}
                >
                    <button
                        className="px-8 py-3 bg-gradient-to-r from-[#3498DB] to-[#2980B9] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105"
                        onClick={onHeroClick}
                    >
                        Try Muwale Security 
                    </button>
                </motion.div>

                {/* Hero Image */}
                <motion.div
                    className="mt-12 w-full max-w-5xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.3, duration: 0.8 }}
                >
                    <div className="relative w-full h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                            src="https://raw.githubusercontent.com/Timvane-coder/MySite-/refs/heads/main/file/IMG-20251012-WA0003.jpg"
                            alt="API Integration Illustration"
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2C3E50]/40 to-transparent" />
                    </div>
                </motion.div>
            </div>

            <motion.div
                className="absolute bottom-4 sm:bottom-8 left-4 right-4 sm:left-8 sm:right-8 flex justify-between items-end"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 0.8 }}
            >
                <div className="text-left">
                    <p className="text-sm text-[#95A5A6]">Powering Security</p>
                    <p className="text-lg font-semibold text-[#34495E]">Since 2020</p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-[#95A5A6]">Trusted by industry leaders</p>
                    <p className="text-lg font-semibold text-[#34495E]">0+ Enterprise Clients</p>
                </div>
            </motion.div>
        </section>
    )
          
}
