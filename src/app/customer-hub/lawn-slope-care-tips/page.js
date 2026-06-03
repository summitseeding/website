import Link from "next/link";

export const metadata = {
    title: "Lawn & Slope Care Tips",
    description: "Expert advice on maintaining healthy lawns and stable slopes with practical tips for watering, mowing, and seasonal care.",
};

export default function LawnSlopeCareTipsPage() {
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
                                <span className="ml-1 text-sm font-medium text-gray-500">Lawn & Slope Care Tips</span>
                            </div>
                        </li>
                    </ol>
                </nav>

                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-4xl font-serif font-bold tracking-tight text-gray-900 sm:text-5xl mb-6">
                        Lawn & Slope Care Tips
                    </h1>
                    <p className="text-xl leading-8 text-gray-600">
                        Discover expert tips for maintaining beautiful, healthy lawns and stable slopes. From watering techniques to seasonal maintenance, we&apos;ll help you keep your landscape thriving.
                    </p>
                </div>

                {/* Content Placeholder */}
                <div className="prose prose-lg max-w-none">
                    <div className="bg-primary-50 border-l-4 border-primary-600 p-6 mb-8">
                        <p className="text-sm font-semibold text-primary-900 mb-2">Content Coming Soon</p>
                        <p className="text-sm text-primary-800">
                            This page is currently under development. We&apos;re compiling our best tips and techniques for lawn and slope maintenance based on years of experience in the Rocky Mountain region.
                        </p>
                    </div>

                    <h2 className="text-2xl font-serif font-bold text-gray-900 mt-12 mb-4">Topics We&apos;ll Cover:</h2>
                    <ul className="space-y-3 text-gray-600">
                        <li className="flex items-start">
                            <svg className="h-6 w-6 text-primary-600 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Optimal watering schedules for different seasons</span>
                        </li>
                        <li className="flex items-start">
                            <svg className="h-6 w-6 text-primary-600 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Mowing best practices for healthy grass</span>
                        </li>
                        <li className="flex items-start">
                            <svg className="h-6 w-6 text-primary-600 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Slope stabilization and vegetation management</span>
                        </li>
                        <li className="flex items-start">
                            <svg className="h-6 w-6 text-primary-600 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Weed control and disease prevention</span>
                        </li>
                        <li className="flex items-start">
                            <svg className="h-6 w-6 text-primary-600 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Seasonal lawn care calendar for the Rocky Mountains</span>
                        </li>
                    </ul>
                </div>

                {/* CTA */}
                <div className="mt-16 rounded-2xl bg-gray-50 p-8 text-center">
                    <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                        Looking for Professional Care?
                    </h2>
                    <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                        While DIY care can be rewarding, our professional maintenance services ensure your lawn and slopes stay healthy year-round.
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
