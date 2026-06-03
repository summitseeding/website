"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
    { name: "Home", href: "/" },
    {
        name: "Services",
        href: "/services",
        subItems: [
            { name: "Native Grass Seeding", href: "/services/native-grass-seeding" },
            { name: "Turfgrass Seeding", href: "/services/turf-grass-seeding" },
            { name: "Erosion Control", href: "/services/erosion-control" },
            { name: "Drill Seeding", href: "/services/drill-seeding" },
            { name: "Broadcast Seeding", href: "/services/broadcast-seeding" },
            { name: "Land Reclamation", href: "/services/land-reclamation" },
        ]
    },
    { name: "Projects", href: "/projects" },
    { name: "Blog", href: "/blog" },
    { name: "Customer Hub", href: "/customer-hub" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
];

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
        setServicesOpen(false);
    };
    const pathname = usePathname();

    const isServicesActive = pathname.startsWith('/services') && pathname !== '/services';

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white shadow-sm py-2">
                <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8" aria-label="Global">
                    <div className="flex">
                        <Link href="/" className="-m-1.5 p-1.5 flex items-center">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/images/summit_seeding_logo.svg" alt="Summit Seeding" style={{ height: '30px' }} className="w-auto" />
                        </Link>
                    </div>
                    <div className="flex lg:hidden">
                        <button
                            type="button"
                            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 hover:bg-gray-100 transition-colors"
                            onClick={() => {
                                if (mobileMenuOpen) {
                                    closeMobileMenu();
                                } else {
                                    setMobileMenuOpen(true);
                                }
                            }}
                        >
                            <span className="sr-only">Open main menu</span>
                            {mobileMenuOpen ? (
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                                </svg>
                            )}
                        </button>
                    </div>
                    <div className="hidden lg:flex lg:gap-x-8 lg:items-center h-full relative">
                        {navigation.map((item) => (
                            item.subItems ? (
                                <div key={item.name} className="relative group flex items-center h-full">
                                    <Link
                                        href={item.href}
                                        className={`text-[15.5px] font-semibold flex items-center gap-1 leading-6 px-2 py-2.5 rounded-md border border-transparent transition-all hover:text-primary-600 hover:border-primary-600 ${pathname === item.href || (item.href === '/services' && isServicesActive) ? "text-primary-600" : "text-gray-900"
                                            }`}
                                    >
                                        {item.name}
                                        <svg className="h-4 w-4 text-gray-400 group-hover:text-primary-600 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                        </svg>
                                    </Link>
                                    <div className="absolute left-0 top-full hidden w-64 pt-2 shadow-[0_10px_30px_rgba(0,0,0,0.05)] group-hover:block z-50">
                                        <div className="rounded-xl bg-white p-2 shadow-lg ring-1 ring-gray-900/5">
                                            {item.subItems.map((sub) => (
                                                <Link
                                                    key={sub.name}
                                                    href={sub.href}
                                                    className={`block rounded-lg px-4 py-3 text-sm font-semibold leading-6 transition-colors hover:bg-primary-50 hover:text-primary-600 ${pathname === sub.href ? "text-primary-600 bg-primary-50/50" : "text-gray-900"}`}
                                                >
                                                    {sub.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`text-[15.5px] font-semibold leading-6 px-2 py-2.5 rounded-md border border-transparent transition-all hover:text-primary-600 hover:border-primary-600 ${pathname === item.href ? "text-primary-600" : "text-gray-900"
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            )
                        ))}
                    </div>
                    <div className="hidden lg:flex">
                        <Link href="/contact" className="rounded-md bg-primary-600 px-3.5 py-2.5 text-[15.5px] font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 transition-colors">
                            Request a Quote
                        </Link>
                    </div>
                </nav>
            </header>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
                    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={closeMobileMenu} />
                    <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 shadow-xl animate-slide-in-right">
                        <div className="flex items-center justify-between">
                            <Link href="/" className="-m-1.5 p-1.5 flex items-center" onClick={closeMobileMenu}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src="/images/summit_seeding_logo.svg" alt="Summit Seeding" style={{ height: '26px' }} className="w-auto" />
                            </Link>
                            <button
                                type="button"
                                className="-m-2.5 rounded-md p-2.5 text-gray-700 hover:bg-gray-100 transition-colors"
                                onClick={closeMobileMenu}
                            >
                                <span className="sr-only">Close menu</span>
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="mt-6 flow-root">
                            <div className="-my-6 divide-y divide-gray-500/10">
                                <div className="space-y-2 py-6">
                                    {navigation.map((item) => (
                                        item.subItems ? (
                                            <div key={item.name}>
                                                <button
                                                    type="button"
                                                    className={`-mx-3 flex w-full items-center gap-1 rounded-lg px-3 py-2 text-base font-semibold leading-7 hover:bg-gray-50 transition-colors ${pathname === item.href || (item.href === '/services' && isServicesActive) ? "text-primary-600" : "text-gray-900"}`}
                                                    onClick={() => setServicesOpen(!servicesOpen)}
                                                >
                                                    {item.name}
                                                    <svg
                                                        className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth="2"
                                                        stroke="currentColor"
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                                    </svg>
                                                </button>
                                                <div
                                                    className="overflow-hidden transition-all duration-300 ease-in-out"
                                                    style={{ maxHeight: servicesOpen ? `${(item.subItems.length + 1) * 52}px` : '0px' }}
                                                >
                                                    <div className="pl-6 space-y-1 py-1">
                                                        <Link
                                                            href={item.href}
                                                            className={`block rounded-lg px-3 py-2 text-sm font-medium leading-7 hover:bg-gray-50 hover:text-primary-600 transition-colors ${pathname === item.href && !isServicesActive ? "text-primary-600" : "text-gray-600"}`}
                                                            onClick={closeMobileMenu}
                                                        >
                                                            View All Services
                                                        </Link>
                                                        {item.subItems.map((sub) => (
                                                            <Link
                                                                key={sub.name}
                                                                href={sub.href}
                                                                className={`block rounded-lg px-3 py-2 text-sm font-medium leading-7 hover:bg-gray-50 hover:text-primary-600 transition-colors ${pathname === sub.href ? "text-primary-600" : "text-gray-600"}`}
                                                                onClick={closeMobileMenu}
                                                            >
                                                                {sub.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                className={`-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 hover:bg-gray-50 ${pathname === item.href ? "text-primary-600" : "text-gray-900"}`}
                                                onClick={closeMobileMenu}
                                            >
                                                {item.name}
                                            </Link>
                                        )
                                    ))}
                                </div>
                                <div className="py-6">
                                    <Link
                                        href="/contact"
                                        className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-white bg-primary-600 hover:bg-primary-500 transition-colors"
                                        onClick={closeMobileMenu}
                                    >
                                        Request a Quote
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
