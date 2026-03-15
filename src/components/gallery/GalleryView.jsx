"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

export default function GalleryView({ projects }) {
    const [selectedIndex, setSelectedIndex] = useState(null);

    const openLightbox = (index) => setSelectedIndex(index);
    const closeLightbox = () => setSelectedIndex(null);

    const nextImage = useCallback(() => {
        setSelectedIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
    }, [projects.length]);

    const prevImage = useCallback(() => {
        setSelectedIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
    }, [projects.length]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (selectedIndex === null) return;
            if (e.key === "ArrowRight") nextImage();
            if (e.key === "ArrowLeft") prevImage();
            if (e.key === "Escape") closeLightbox();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedIndex, nextImage, prevImage]);

    return (
        <>
            <div className="mt-16 flow-root">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            onClick={() => openLightbox(index)}
                            className="relative aspect-[16/9] group overflow-hidden rounded-lg bg-gray-100 cursor-pointer"
                        >
                            <Image
                                src={project.src}
                                alt={project.alt}
                                fill
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                            <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <p className="text-sm font-medium text-white">{project.alt}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {selectedIndex !== null && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 transition-opacity duration-300">
                    <button
                        onClick={closeLightbox}
                        className="absolute top-6 right-6 z-[110] text-white hover:text-gray-300 focus:outline-none"
                        aria-label="Close lightbox"
                    >
                        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <button
                        onClick={prevImage}
                        className="absolute left-4 z-[110] text-white hover:text-gray-300 focus:outline-none bg-black/20 p-2 rounded-full hover:bg-black/40"
                        aria-label="Previous image"
                    >
                        <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                        </svg>
                    </button>

                    <div className="relative w-full max-w-5xl px-4 aspect-[4/3] flex items-center justify-center">
                        <Image
                            src={projects[selectedIndex].src}
                            alt={projects[selectedIndex].alt}
                            fill
                            className="object-contain select-none"
                        />
                    </div>

                    <button
                        onClick={nextImage}
                        className="absolute right-4 z-[110] text-white hover:text-gray-300 focus:outline-none bg-black/20 p-2 rounded-full hover:bg-black/40"
                        aria-label="Next image"
                    >
                        <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                    </button>

                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 text-sm">
                        {selectedIndex + 1} / {projects.length} - {projects[selectedIndex].alt}
                    </div>
                </div>
            )}
        </>
    );
}
