import Link from "next/link";

export const metadata = {
    title: "Native & Wildflower Seed Care Guide",
    description: "Essential tips and best practices for maintaining your native and wildflower plantings to ensure optimal growth and long-term success.",
};

export default function NativeWildflowerSeedCarePage() {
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
                                <span className="ml-1 text-sm font-medium text-gray-500">Native & Wildflower Seed Care</span>
                            </div>
                        </li>
                    </ol>
                </nav>

                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-4xl font-serif font-bold tracking-tight text-gray-900 sm:text-5xl mb-6">
                        Native & Wildflower Seed Care Guide
                    </h1>
                    <p className="text-xl leading-8 text-gray-600">
                        Proper care is crucial for the success of your native and wildflower plantings. Follow these guidelines to ensure optimal growth and establish a thriving, natural landscape.
                    </p>
                </div>

                {/* Content */}
                <div className="prose prose-lg max-w-none">
                    {/* Weeks 1-5 Section */}
                    <div className="mb-12">
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6 pb-3 border-b-2 border-primary-600">
                            Weeks 1–5: Initial Establishment
                        </h2>

                        <h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Watering</h3>
                        <p className="text-gray-700 mb-4">
                            During the first five weeks, maintaining consistent moisture is critical for seed germination and early root development.
                        </p>
                        <ul className="space-y-2 text-gray-700 mb-6">
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span>Keep all seeded areas moist using wet/dry cycles—never allow the soil to dry out completely or become waterlogged</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span>Water frequently during daytime hours with light, gentle sprinklings</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span>Avoid saturation and puddling—water should absorb into the soil, not pool on the surface</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span>Monitor weather: Turn off sprinklers when rain is expected to prevent over-saturation</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span><strong>If puddling occurs:</strong> Shut off sprinklers immediately, allow the area to dry, adjust sprinkler coverage, and resume watering to maintain moist (not saturated) conditions</span>
                            </li>
                        </ul>
                        <p className="text-gray-600 italic mb-6">See watering schedule recommendations below.</p>

                        <h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Fertilizer</h3>
                        <p className="text-gray-700 mb-4">
                            Apply granular nitrogen-heavy fertilizer every 4 weeks during the establishment period. Recommended formulations include:
                        </p>
                        <ul className="space-y-2 text-gray-700 mb-6">
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span>21-0-0</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span>28-4-10</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span>31-3-5</span>
                            </li>
                        </ul>

                        <h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Weed Control</h3>
                        <p className="text-gray-700 mb-4">
                            Manage weeds gently during this phase to avoid disturbing young seedlings:
                        </p>
                        <ul className="space-y-2 text-gray-700 mb-6">
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span><strong>Preferred method:</strong> Hand-pulling and weed whacking</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span><strong>If chemical control is necessary:</strong> Spot spray with selective herbicides such as 2,4-D, 3-way, Pasture Pro, or similar selective herbicide products</span>
                            </li>
                        </ul>
                    </div>

                    {/* Weeks 5+ Section */}
                    <div className="mb-12">
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6 pb-3 border-b-2 border-primary-600">
                            Weeks 5+: Growth & Transition
                        </h2>

                        <h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Watering</h3>
                        <p className="text-gray-700 mb-4">
                            As the grass matures and develops root systems, gradually reduce watering frequency.
                        </p>
                        <ul className="space-y-2 text-gray-700 mb-6">
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span><strong>Reduce water as grass establishes</strong> — The developing canopy will create its own shade, reducing evaporation</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span>Maintain moist (not saturated) conditions by adjusting sprinkler run times</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span>Continue daytime watering as long as the surface dries completely during the day</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span>Transition to morning/evening watering as temperatures drop and evaporation decreases</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span>Switch to normal lawn watering after 3–5 months (typically once the lawn is fully established)</span>
                            </li>
                        </ul>

                        <h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Weed Control</h3>
                        <p className="text-gray-700 mb-4">
                            Once the seedlings are established, more aggressive weed management is possible:
                        </p>
                        <ul className="space-y-2 text-gray-700 mb-6">
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span>Starting at 5–6 weeks after planting, selective chemical herbicides can be applied via broadcast or spot spraying if needed</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary-600 mr-3 mt-1">•</span>
                                <span>Use the same selective herbicide options as the establishment phase</span>
                            </li>
                        </ul>
                    </div>

                    {/* Watering Schedules */}
                    <div className="mb-12">
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6 pb-3 border-b-2 border-primary-600">
                            Recommended Watering Schedules
                        </h2>

                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">Cooler Weather / Mature Lawns</h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full border-collapse border border-gray-300">
                                    <thead className="bg-primary-100">
                                        <tr>
                                            <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">9:00 AM</th>
                                            <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">1:00 PM</th>
                                            <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">5:00 PM</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="bg-white">
                                            <td className="border border-gray-300 px-4 py-3 text-center text-2xl text-primary-600">✓</td>
                                            <td className="border border-gray-300 px-4 py-3 text-center text-2xl text-primary-600">✓</td>
                                            <td className="border border-gray-300 px-4 py-3 text-center text-2xl text-primary-600">✓</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="mb-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">Warmer Weather</h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full border-collapse border border-gray-300">
                                    <thead className="bg-primary-100">
                                        <tr>
                                            <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">9:00 AM</th>
                                            <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">12:00 PM</th>
                                            <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">3:00 PM</th>
                                            <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">6:00 PM</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="bg-white">
                                            <td className="border border-gray-300 px-4 py-3 text-center text-2xl text-primary-600">✓</td>
                                            <td className="border border-gray-300 px-4 py-3 text-center text-2xl text-primary-600">✓</td>
                                            <td className="border border-gray-300 px-4 py-3 text-center text-2xl text-primary-600">✓</td>
                                            <td className="border border-gray-300 px-4 py-3 text-center text-2xl text-primary-600">✓</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <p className="text-sm text-gray-600 italic">
                            <strong>Note:</strong> Adjust these schedules based on local rainfall, temperature, and soil moisture. Refer to the watering guidelines above for soil conditions to maintain.
                        </p>
                    </div>

                    {/* Quick Reference Checklist */}
                    <div className="mb-12">
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6 pb-3 border-b-2 border-primary-600">
                            Quick Reference Checklist
                        </h2>

                        <div className="bg-primary-50 rounded-lg p-6 mb-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">Weeks 1–5:</h3>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start">
                                    <span className="text-primary-600 mr-3">☐</span>
                                    <span>Keep soil consistently moist (wet/dry cycles)</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-primary-600 mr-3">☐</span>
                                    <span>Water during daytime hours only</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-primary-600 mr-3">☐</span>
                                    <span>Prevent saturation and puddling</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-primary-600 mr-3">☐</span>
                                    <span>Check weather before watering</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-primary-600 mr-3">☐</span>
                                    <span>Apply nitrogen fertilizer every 4 weeks</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-primary-600 mr-3">☐</span>
                                    <span>Control weeds by pulling or spot spraying</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-primary-50 rounded-lg p-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">Weeks 5+:</h3>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start">
                                    <span className="text-primary-600 mr-3">☐</span>
                                    <span>Gradually reduce watering frequency</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-primary-600 mr-3">☐</span>
                                    <span>Transition to morning/evening watering</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-primary-600 mr-3">☐</span>
                                    <span>Switch to normal lawn watering after 3–5 months</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-primary-600 mr-3">☐</span>
                                    <span>Use selective herbicides if needed (5–6 weeks post-planting)</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Questions Section */}
                    <div className="bg-gray-50 rounded-lg p-8 border-l-4 border-primary-600">
                        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">Questions?</h2>
                        <p className="text-gray-700 mb-6">
                            Contact us anytime—we&apos;re here to help your native and wildflower seed thrive!
                        </p>
                        <div className="space-y-3">
                            <div className="flex items-center">
                                <svg className="h-5 w-5 text-primary-600 mr-3" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                </svg>
                                <span className="text-gray-700">
                                    <strong>Phone:</strong> <a href="tel:435-709-8003" className="text-primary-600 hover:text-primary-500 transition-colors">(435) 709-8003</a>
                                </span>
                            </div>
                            <div className="mt-8">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 transition-all hover:scale-105"
                                >
                                    Contact Us
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
