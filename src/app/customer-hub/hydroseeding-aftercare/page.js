import Link from "next/link";

export const metadata = {
    title: "Hydroseeding Aftercare",
    description: "Essential tips and best practices for maintaining your newly hydroseeded lawn to ensure optimal growth and long-term success.",
};

export default function HydroseedingAftercarePage() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-4xl px-6 lg:px-8">
                {/* Breadcrumb */}
                <nav className="flex mb-8" aria-label="Breadcrumb">
                    <ol className="inline-flex items-center space-x-1 md:space-x-3">
                        <li className="inline-flex items-center">
                            <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-primary-600">
                                Home
                            </Link>
                        </li>
                        <li>
                            <div className="flex items-center">
                                <svg className="w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                                </svg>
                                <Link href="/customer-hub" className="ml-1 text-sm font-medium text-gray-700 hover:text-primary-600">
                                    Customer Hub
                                </Link>
                            </div>
                        </li>
                        <li aria-current="page">
                            <div className="flex items-center">
                                <svg className="w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                                </svg>
                                <span className="ml-1 text-sm font-medium text-gray-500">Hydroseeding Aftercare</span>
                            </div>
                        </li>
                    </ol>
                </nav>

                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-4xl font-serif font-bold tracking-tight text-gray-900 sm:text-5xl mb-6">
                        Hydroseeding Aftercare Guide
                    </h1>
                    <p className="text-xl leading-8 text-gray-600">
                        Proper aftercare is crucial for the success of your hydroseeded lawn. Follow these guidelines to ensure optimal growth and establish a healthy, lush landscape.
                    </p>
                </div>

                {/* Content Placeholder */}
                <div className="prose prose-lg max-w-none">
                    <div className="bg-primary-50 border-l-4 border-primary-600 p-6 mb-8">
                        <p className="text-sm font-semibold text-primary-900 mb-2">Content Coming Soon</p>
                        <p className="text-sm text-primary-800">
                            This page is currently under development. We&apos;re working on comprehensive aftercare instructions to help you achieve the best results from your hydroseeding project.
                        </p>
                    </div>

                    <h2 className="text-2xl font-serif font-bold text-gray-900 mt-12 mb-4">Topics We&apos;ll Cover:</h2>
                    <ul className="space-y-3 text-gray-600">
                        <li className="flex items-start">
                            <svg className="h-6 w-6 text-primary-600 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Watering schedule and techniques for the first 30 days</span>
                        </li>
                        <li className="flex items-start">
                            <svg className="h-6 w-6 text-primary-600 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>When and how to perform your first mowing</span>
                        </li>
                        <li className="flex items-start">
                            <svg className="h-6 w-6 text-primary-600 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Fertilization and soil amendment recommendations</span>
                        </li>
                        <li className="flex items-start">
                            <svg className="h-6 w-6 text-primary-600 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Common issues and troubleshooting tips</span>
                        </li>
                        <li className="flex items-start">
                            <svg className="h-6 w-6 text-primary-600 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Seasonal care and long-term maintenance</span>
                        </li>
                    </ul>
                </div>

                {/* CTA */}
                <div className="mt-16 rounded-2xl bg-gray-50 p-8 text-center">
                    <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                        Need Expert Advice?
                    </h2>
                    <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                        Our team is here to help answer your questions and provide personalized guidance for your specific project.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-flex items-center rounded-md bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 transition-colors"
                    >
                        Contact Us
                    </Link>
                </div>
            </div>
        </div>
    );
}
