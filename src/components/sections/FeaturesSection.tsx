"use client"

import React from 'react'
import { motion } from 'framer-motion'
import FeatureCard from '../ui/FeatureCard'
import { features } from '@/constants/sections/FeaturesSec-const'
import Image from 'next/image'

export default function FeaturesSection() {
    return (
        <section id="features" className="py-20 bg-[#F0F4F8]">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-[#2C3E50] mb-4">
                        Powerful Security for Your Home and Business
                    </h2>
                    <p className="text-xl text-[#7F8C8D] max-w-2xl mx-auto">
                        Discover why Business and Individuals choose Muwale Security for their events and homes
                    </p>

                    {/* Feature Section Image */}
                    <motion.div
                        className="mt-8 flex justify-center"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative w-full max-w-3xl h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://raw.githubusercontent.com/Timvane-coder/MySite-/refs/heads/main/file/IMG-20251012-WA0007.jpg"
                                alt="API Features Dashboard"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2C3E50]/50 to-transparent" />
                        </div>
                    </motion.div>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <FeatureCard {...feature} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )

}  
