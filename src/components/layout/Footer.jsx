"use client";

import Link from "next/link";

const navigation = {
    main: [
        { name: "Home", href: "/" },
        { name: "Services", href: "/services" },
        { name: "Projects", href: "/projects" },
        { name: "Blog", href: "/blog" },
        { name: "Customer Hub", href: "/customer-hub" },
        { name: "FAQ", href: "/faq" },
    ],
    social: [
        {
            name: "Facebook",
            href: "https://www.facebook.com/Summitseeding/",
            // Try to open via scheme, fallback to web
            appHref: "fb://facewebmodal/f?href=https://www.facebook.com/Summitseeding/",
            icon: (props) => (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    {...props}
                >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
            ),
        },
        {
            name: "Instagram",
            href: "https://www.instagram.com/summit_seeding/",
            appHref: "instagram://user?username=summit_seeding",
            icon: (props) => (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    {...props}
                >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
            ),
        },
        {
            name: "YouTube",
            href: "#",
            icon: (props) => (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    {...props}
                >
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2h15a2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2Z" />
                    <path d="m10 15 5-3-5-3z" />
                </svg>
            ),
        },
    ],
};

export default function Footer() {
    const handleSocialClick = (e, appHref) => {
        // On mobile devices, attempt to open the native app first, then fallback to web URL
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

        if (isMobile && appHref) {
            e.preventDefault();

            // Try to open the native app
            window.location.assign(appHref);

            // Fallback to web URL if app isn't installed
            setTimeout(() => {
                window.open(e.currentTarget.href, '_blank');
            }, 500);
        }
    };

    return (
        <footer className="bg-gray-900" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>
            <div className="mx-auto max-w-7xl px-6 pb-[35px] pt-[71px] sm:pt-[106px] lg:px-8 lg:pt-[141px]">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8">
                        <Link href="/">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/images/summit_seeding_logo_reverse.svg" alt="Summit Seeding" style={{ height: '40px' }} className="w-auto" />
                        </Link>
                        <p className="text-sm leading-6 text-gray-300">
                            Transforming landscapes and solving erosion challenges with precision and care.
                        </p>
                        <div className="flex space-x-6">
                            {navigation.social.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="text-gray-500 hover:text-gray-400"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => item.appHref && handleSocialClick(e, item.appHref)}
                                >
                                    <span className="sr-only">{item.name}</span>
                                    <item.icon className="h-6 w-6" aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 xl:col-span-2 xl:mt-0">
                        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-white">Navigation</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {navigation.main.map((item) => (
                                        <li key={item.name}>
                                            <Link href={item.href} className="text-sm leading-6 text-primary-500 hover:text-white transition-colors">
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-white">Services</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li>
                                        <Link href="/services/native-grass-seeding" className="text-sm leading-6 text-primary-500 hover:text-white transition-colors">
                                            Native Grass Seeding
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/services/turf-grass-seeding" className="text-sm leading-6 text-primary-500 hover:text-white transition-colors">
                                            Turfgrass Seeding
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/services/erosion-control" className="text-sm leading-6 text-primary-500 hover:text-white transition-colors">
                                            Erosion Control
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/services/drill-seeding" className="text-sm leading-6 text-primary-500 hover:text-white transition-colors">
                                            Drill Seeding
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/services/broadcast-seeding" className="text-sm leading-6 text-primary-500 hover:text-white transition-colors">
                                            Broadcast Seeding
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/services/land-reclamation" className="text-sm leading-6 text-primary-500 hover:text-white transition-colors">
                                            Land Reclamation
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="">
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-white">Contact</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li className="text-sm leading-6 text-primary-500">
                                        <span className="text-white font-semibold">Area: </span> Serving the Intermountain West
                                    </li>
                                    <li className="text-sm leading-6 text-primary-500">
                                        <span className="text-white font-semibold">Phone: </span>
                                        <a href="tel:435-709-8003" className="hover:text-white transition-colors">(435) 709-8003</a>
                                    </li>

                                    <li className="mt-4">
                                        <Link href="/contact" className="inline-flex items-center rounded-md bg-primary-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600">
                                            Contact Us
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
                    <p className="text-xs leading-5 text-gray-400 text-center">
                        &copy; 2026 Summit Seeding LLC. All rights reserved.
                        <span className="mx-2">|</span>
                        <Link href="/privacy-policy" className="hover:text-gray-300">Privacy Policy</Link>
                    </p>
                </div>
            </div>
        </footer>
    );
}
