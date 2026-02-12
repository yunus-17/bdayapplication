import React from "react";
import { motion } from "framer-motion";

const AmmiGallery = () => {
    // Array of family photos from public/images
    const photos = [
        "/images/mom1.jpeg",
        "/images/mom2.jpeg",
        "/images/mom3.jpeg",
        "/images/mom4.jpeg",
        "/images/mom5.jpeg",
        "/images/mom6.jpeg"
    ];

    return (
        <div className="w-full flex justify-center py-8 md:py-16 lg:py-24 px-4 bg-transparent">
            {/* Realistic Wall Frame Container - Optimized for all screens */}
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="relative w-full max-w-6xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8),0_40px_100px_-20px_rgba(0,0,0,0.5)] rounded-[2rem] md:rounded-[3rem] overflow-hidden"
            >
                {/* 1. OUTER WOODEN FRAME */}
                <div className="p-3 md:p-8 lg:p-12 bg-gradient-to-br from-[#3d2b1f] via-[#5d4a3b] to-[#4a3728] border-b-4 md:border-b-8 border-r-4 md:border-r-8 border-black/40">

                    {/* 2. INNER DEPTH LAYER */}
                    <div className="bg-[#c2b280] p-[2px] md:p-[4px] rounded-[1.2rem] md:rounded-[2.2rem] shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)] border-t border-l border-white/10">

                        {/* 3. WHITE MAT BORDER AREA */}
                        <div className="bg-[#fcfaf7] p-6 md:p-14 lg:p-20 rounded-[1.1rem] md:rounded-[2rem] shadow-[inset_0_2px_15px_rgba(0,0,0,0.05)] border border-black/5">

                            {/* IMAGE GRID - Responsive breakpoints */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 lg:gap-14 items-center">
                                {photos.map((photo, index) => (
                                    <motion.div
                                        key={index}
                                        whileHover={{ scale: 1.03, rotate: index % 2 === 0 ? 0.5 : -0.5 }}
                                        transition={{ duration: 0.4, ease: "easeOut" }}
                                        className="relative aspect-square overflow-hidden rounded-xl md:rounded-3xl shadow-lg bg-gray-200 group border-[0.3rem] md:border-[0.6rem] border-white shadow-[0_5px_15px_-3px_rgba(0,0,0,0.1)]"
                                    >
                                        <img
                                            src={photo}
                                            alt={`Family Moment ${index + 1}`}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        {/* Soft inner glow */}
                                        <div className="absolute inset-0 rounded-xl md:rounded-3xl shadow-[inset_0_0_15px_rgba(0,0,0,0.1)] pointer-events-none" />
                                        {/* Subtle overlay */}
                                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </motion.div>
                                ))}
                            </div>

                            {/* Caption Section - Scaling typography */}
                            <div className="text-center mt-12 md:mt-20 lg:mt-28">
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5, duration: 1 }}
                                    className="text-gray-500 text-xl md:text-4xl lg:text-6xl italic tracking-[0.2em] md:tracking-[0.4em] font-serif font-extralight opacity-75"
                                >
                                    Happy Family
                                </motion.p>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Subtle Glare Effect */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-30 mix-blend-overlay" />
            </motion.div>
        </div>
    );
};

export default AmmiGallery;
