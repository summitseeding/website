import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicePages } from "@/data/servicePages";
import ServiceGallery from "@/components/ServiceGallery";

export async function generateStaticParams() {
    return servicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const service = servicePages.find((s) => s.slug === slug);
    if (!service) return {};
    return {
        title: service.title,
        description: service.metaDescription,
        openGraph: {
            title: `${service.title} | Summit Seeding`,
            description: service.metaDescription,
            images: [service.heroImage],
        },
    };
}

export default async function ServiceDetailPage({ params }) {
    const { slug } = await params;
    const service = servicePages.find((s) => s.slug === slug);
    if (!service) notFound();

    return (
        <div className="bg-white">
            {/* Hero Banner */}
            <div className="relative isolate overflow-hidden pt-24 text-white min-h-[35vh] flex items-end">
                <Image
                    src={service.heroImage}
                    alt={service.heroImageAlt}
                    fill
                    className="absolute inset-0 -z-10 h-full w-full object-cover"
                    sizes="100vw"
                    priority
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
                <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-12 w-full">
                    <h1 className="text-3xl font-serif font-bold tracking-tight sm:text-4xl text-shadow-lg">
                        {service.title}
                    </h1>
                </div>
            </div>

            {/* Content */}
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 sm:py-20">
                {/* Gallery (floated right, placed before intro so text wraps beside it) */}
                <div className="mt-10 mb-8 sm:float-right sm:ml-8 sm:mb-6 sm:mt-0 sm:w-[200px] lg:ml-10 lg:mb-8 lg:mt-0 lg:w-[400px]">
                    <ServiceGallery images={service.gallery} />
                </div>

                {/* Intro */}
                <p className="text-lg leading-8 text-gray-700">
                    {service.intro}
                </p>

                {/* Highlights */}
                <div className="mt-10">
                    <h2 className="text-2xl font-serif font-bold text-gray-900">
                        Why Choose Our {service.title} Services
                    </h2>
                    <ul className="mt-6 space-y-3">
                        {service.highlights.map((item) => (
                            <li key={item} className="flex gap-x-3 text-base leading-7 text-gray-600">
                                <svg className="h-7 w-5 flex-none text-primary-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                </svg>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Process Section */}
                <div className="mt-12">
                    <h2 className="text-2xl font-serif font-bold text-gray-900">
                        {service.processHeading}
                    </h2>
                    <p className="mt-4 text-base leading-7 text-gray-600">
                        {service.processContent}
                    </p>
                </div>

                {/* Applications */}
                <div className="mt-12">
                    <h2 className="text-2xl font-serif font-bold text-gray-900">
                        {service.applicationsHeading}
                    </h2>
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                        {service.applications.map((app) => (
                            <div key={app} className="flex gap-x-3 text-base leading-7 text-gray-600">
                                <svg className="h-7 w-5 flex-none text-primary-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                    <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                                </svg>
                                {app}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Clear float */}
                <div className="clear-both" />

                {/* CTA */}
                <div className="mt-20 rounded-3xl bg-primary-900 px-6 py-16 sm:px-16">
                    <div className="mx-auto max-w-4xl text-center">
                        <h2 className="text-3xl font-serif font-bold tracking-tight text-white sm:text-4xl">
                            Ready to get started with {service.title.toLowerCase()}?
                        </h2>
                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-primary-200">
                            Our team will assess your site, recommend the best approach, and provide a detailed, no-obligation quote for your project.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <Link
                                href="/contact"
                                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary-900 shadow-sm hover:bg-primary-50 transition-all hover:scale-105"
                            >
                                Request a Quote
                            </Link>
                            <Link href="/services" className="text-sm font-semibold leading-6 text-white hover:text-primary-200 transition-colors">
                                All Services <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
