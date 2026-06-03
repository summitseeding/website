import Link from "next/link";

const customerHubItems = [
    {
        title: "Native & Wildflower Seed Care Guide",
        description: "Essential tips and best practices for maintaining your native and wildflower plantings to ensure optimal growth and long-term success.",
        href: "/customer-hub/native-wildflower-seed-care",
        icon: (
            <svg className="h-12 w-12 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.456-2.455L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
            </svg>
        ),
    },
    {
        title: "Erosion Control Care",
        description: "Learn how to maintain and monitor your erosion control systems to protect your property and ensure environmental compliance.",
        href: "/customer-hub/erosion-control-care",
        icon: (
            <svg className="h-12 w-12 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
        ),
    },
    {
        title: "Lawn & Slope Care Tips",
        description: "Expert advice on maintaining healthy lawns and stable slopes with practical tips for watering, mowing, and seasonal care.",
        href: "/customer-hub/lawn-slope-care-tips",
        icon: (
            <svg className="h-12 w-12 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M3 12h2.25m.386-6.364l1.591 1.591M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            </svg>
        ),
    },
];

export const metadata = {
    title: "Customer Hub",
    description: "Expert resources for hydroseeding, erosion control, and lawn maintenance. Your one-stop destination for project care and success.",
};

export default function CustomerHubPage() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                {/* Header */}
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Customer Hub
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Comprehensive guides to help you maintain and protect your investment. From hydroseeding aftercare to erosion control maintenance, we&apos;ve got you covered.
                    </p>
                </div>

                {/* Care Guide Cards */}
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {customerHubItems.map((guide) => (
                            <div key={guide.title} className="flex flex-col group hover:translate-y-[-4px] transition-transform duration-300">
                                <dt className="flex items-center gap-x-3 text-2xl font-serif font-bold leading-7 text-gray-900">
                                    <div className="rounded-lg bg-primary-50 p-3 group-hover:bg-primary-100 transition-colors">
                                        {guide.icon}
                                    </div>
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{guide.title}</h3>
                                    <p className="flex-auto mb-6">{guide.description}</p>
                                    <p className="mt-6">
                                        <Link
                                            href={guide.href}
                                            className="inline-flex items-center gap-x-2 text-sm font-semibold leading-6 text-primary-600 hover:text-primary-500 transition-colors"
                                        >
                                            Read the guide
                                            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                                <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                                            </svg>
                                        </Link>
                                    </p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>

                {/* CTA Section */}
                <div className="mt-24 rounded-3xl bg-primary-900 px-6 py-16 sm:px-16">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-serif font-bold tracking-tight text-white sm:text-4xl">
                            Need Professional Help?
                        </h2>
                        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-200">
                            While these guides provide essential information, our team is always here to help with personalized advice and professional services.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <Link
                                href="/contact"
                                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary-900 shadow-sm hover:bg-primary-50 transition-all hover:scale-105"
                            >
                                Contact Us
                            </Link>
                            <Link href="/services" className="text-sm font-semibold leading-6 text-white hover:text-primary-200 transition-colors">
                                Our Services <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
