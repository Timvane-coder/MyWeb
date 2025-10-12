"use client"                                                    
import React, { useState } from 'react'                         import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, Github, MessageCircle, Facebook } from 'lucide-react'
import Image from 'next/image'
                                                                interface FormData {
    name: string                                                    email: string                                                   subject: string
    message: string
}
                                                                const ContactSection: React.FC = () => {                            const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        subject: '',
        message: '',
    })

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitMessage, setSubmitMessage] = useState('')

    // Replace these with your actual WhatsApp number and Facebook page URL
    const whatsappNumber = "+265882430605" // Replace with your WhatsApp number (include country code, no + or spaces)
    const facebookPageUrl = "https://www.facebook.com/profile.php?id=61577239948757" // Replace with your Facebook page URL

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }))
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))

        setIsSubmitting(false)
        setSubmitMessage('Thank you for your message. We\'ll get back to you soon!')
        setFormData({ name: '', email: '', subject: '', message: '' })
    }

    const handleWhatsAppClick = () => {
        const message = encodeURIComponent("Hello! I'm interested in API Nexus services.")
        window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank')
    }

    const handleFacebookClick = () => {
        window.open(facebookPageUrl, '_blank')
    }

    return (
        <section id="contact" className="py-20 bg-gradient-to-b from-[#F0F4F8] to-white">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-[#2C3E50] mb-4">
                        Get in Touch
                    </h2>
                    <p className="text-xl text-[#7F8C8D] max-w-2xl mx-auto">
                        Have questions about Muwale Security? We&apos;re here to help. Reach out to us anytime.
                    </p>

                    {/* Contact Section Image */}
                    <motion.div
                        className="mt-8 flex justify-center"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative w-full max-w-4xl h-48 sm:h-64 md:h-80 rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1200&h=600&fit=crop"
                                alt="Contact Us"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2C3E50]/50 to-transparent" />
                        </div>
                    </motion.div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-semibold text-[#2C3E50] mb-6">Send us a message</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-[#34495E] mb-1">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2 border border-[#BDC3C7] rounded-md focus:outline-none focus:ring-2 focus:ring-[#3498DB]"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-[#34495E] mb-1">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2 border border-[#BDC3C7] rounded-md focus:outline-none focus:ring-2 focus:ring-[#3498DB]"
                                />
                            </div>
                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-[#34495E] mb-1">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2 border border-[#BDC3C7] rounded-md focus:outline-none focus:ring-2 focus:ring-[#3498DB]"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-[#34495E] mb-1">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="w-full px-4 py-2 border border-[#BDC3C7] rounded-md focus:outline-none focus:ring-2 focus:ring-[#3498DB]"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full bg-[#3498DB] text-white font-semibold py-3 px-6 rounded-md hover:bg-[#2980B9] transition-colors duration-300 flex items-center justify-center ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {isSubmitting ? 'Sending...' : (
                                    <>
                                        Send Message
                                        <Send className="ml-2 w-5 h-5" />
                                    </>
                                )}
                            </button>
                        </form>
                        {submitMessage && (
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-4 text-[#27AE60] font-medium"
                            >
                                {submitMessage}
                            </motion.p>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h3 className="text-2xl font-semibold text-[#2C3E50] mb-6">Contact Information</h3>
                        <div className="flex items-start space-x-4">
                            <Mail className="w-6 h-6 text-[#3498DB] mt-1" />
                            <div>
                                <h4 className="font-medium text-[#34495E]">Email</h4>
                                <p className="text-[#7F8C8D]">Smuwale5@gmail.com</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <Phone className="w-6 h-6 text-[#3498DB] mt-1" />
                            <div>
                                <h4 className="font-medium text-[#34495E]">Phone</h4>
                                <p className="text-[#7F8C8D]">+265 882 43 06 05</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <MapPin className="w-6 h-6 text-[#3498DB] mt-1" />
                            <div>
                                <h4 className="font-medium text-[#34495E]">Address</h4>
                                <p className="text-[#7F8C8D]"> P.O box 309596 Lilongwe Head Office located in Lilongwe area 18 </p>
                            </div>
                        </div>

                        {/* Social Media Section */}
                        <div>
                            <h4 className="font-medium text-[#34495E] mb-4">Connect With Us</h4>

                            {/* WhatsApp and Facebook Buttons */}
                            <div className="flex flex-col space-y-3 mb-6">
                                <motion.button
                                    onClick={handleWhatsAppClick}
                                    className="flex items-center justify-center bg-[#25D366] text-white py-3 px-6 rounded-lg hover:bg-[#20BA5A] transition-colors duration-300 shadow-md"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <MessageCircle className="w-5 h-5 mr-2" />
                                    Chat on WhatsApp
                                </motion.button>

                                <motion.button
                                    onClick={handleFacebookClick}
                                    className="flex items-center justify-center bg-[#1877F2] text-white py-3 px-6 rounded-lg hover:bg-[#1564D0] transition-colors duration-300 shadow-md"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Facebook className="w-5 h-5 mr-2" />
                                    Visit our Facebook
                                </motion.button>
                            </div>

                            {/* Other Social Media Links */}
                            <h4 className="font-medium text-[#34495E] mb-2">Follow Us</h4>
                            <div className="flex space-x-4">
                                <a href="#" className="text-[#3498DB] hover:text-[#2980B9] transition-colors duration-300">
                                    <Linkedin className="w-6 h-6" />
                                </a>
                                <a href="#" className="text-[#3498DB] hover:text-[#2980B9] transition-colors duration-300">
                                    <Twitter className="w-6 h-6" />
                                </a>
                                <a href="#" className="text-[#3498DB] hover:text-[#2980B9] transition-colors duration-300">
                                    <Github className="w-6 h-6" />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default ContactSection
