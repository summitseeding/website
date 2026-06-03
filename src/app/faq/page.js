import Link from "next/link";

const faqs = [
    {
        question: "What is hydroseeding and how does it work?",
        answer: "Hydroseeding (also known as hydro mulching) is a planting process that sprays a slurry of seed, mulch, fertilizer, and water over prepared soil. The mulch holds moisture and protects seeds, promoting rapid germination. It's far more cost-effective than sod and far more reliable than broadcast seeding alone — making it the preferred method for residential hydroseeding, commercial properties, and large-scale municipal projects.",
    },
    {
        question: "How much does hydroseeding cost compared to sod or traditional seeding?",
        answer: "Hydroseeding typically costs 50–80% less than sod installation while delivering superior root establishment. Compared to drill seeding or broadcast seeding, hydroseeding provides better seed-to-soil contact and moisture retention, which means faster, more uniform results. The exact cost depends on project size, slope conditions, and the seed mix required — contact us for a free, customized quote.",
    },
    {
        question: "When is the best time of year to hydroseed in Utah?",
        answer: "The ideal windows for hydroseeding in Utah are spring (April–June) and early fall (September–October), when soil temperatures support strong germination. However, we perform hydroseeding and reseeding year-round using specialized seed blends adapted to seasonal conditions. For post-wildfire restoration or emergency erosion control, timing is critical and we can mobilize quickly regardless of season.",
    },
    {
        question: "How long until I see results after hydroseeding?",
        answer: "You'll typically see initial germination within 5–7 days under optimal conditions, with a fully established lawn or ground cover in 4–6 weeks. Factors like temperature, watering consistency, and seed blend affect timing. Our Customer Hub includes detailed aftercare guides to help you maximize results for both residential hydroseeding and larger commercial projects.",
    },
    {
        question: "What types of erosion control services do you offer?",
        answer: "We provide comprehensive erosion control solutions including straw wattles, erosion control blankets, silt fencing, and hydroseeding for immediate soil stabilization. Our services cover slope stabilization for steep terrain, roadside reclamation along highways and construction corridors, and SWPPP-compliant installations for developers. We also specialize in dust control measures for active construction sites and disturbed land.",
    },
    {
        question: "Do you handle steep slopes and hillsides?",
        answer: "Absolutely. Slope stabilization is one of our core specialties. We use a combination of hydroseeding, erosion control matting, and engineered solutions to secure slopes that are too steep for traditional methods like drill seeding or slit seeding. Our equipment can reach difficult terrain, and we design custom seed mixes with deep-rooting species for long-term slope stability.",
    },
    {
        question: "What is the difference between hydroseeding, drill seeding, broadcast seeding, and slit seeding?",
        answer: "Each method serves different needs. Hydroseeding applies seed in a protective mulch slurry — ideal for slopes, large areas, and erosion-prone sites. Drill seeding uses mechanical drills to place seed at precise depths, best for flat rangeland and large acreage. Broadcast seeding spreads seed on the surface and is the most basic method, often used as a supplement. Slit seeding (or overseeding) cuts small grooves in existing turf to introduce new seed. We offer all four methods and recommend the best approach based on your specific site conditions.",
    },
    {
        question: "Do you work with commercial contractors, municipalities, and developers?",
        answer: "Yes. A significant portion of our work involves commercial and municipal projects including new construction site reclamation, highway and roadside reclamation, public parks, and athletic field establishment. We're experienced with bid processes, SWPPP compliance, and large-scale project timelines. We also work directly with homeowners for residential hydroseeding and lawn care.",
    },
    {
        question: "What is land reclamation and mine reclamation?",
        answer: "Land reclamation is the process of restoring disturbed land — whether from construction, mining, or natural disaster — back to a stable, vegetated state. Mine reclamation specifically addresses sites impacted by mining operations, requiring specialized soil amendments, native seed restoration, and invasive species management. Our land restoration services also include post-wildfire restoration, pipeline corridor reclamation, and long-term monitoring to ensure environmental compliance.",
    },
    {
        question: "Can you help with post-wildfire restoration?",
        answer: "Yes. Post-wildfire restoration is a time-sensitive specialty of ours. After a wildfire, exposed soil is extremely vulnerable to erosion, mudslides, and invasive species. We deploy rapid-response hydroseeding and erosion control measures to stabilize burn scars, followed by native seed restoration for long-term land restoration. Our team has experience with federal, state, and private post-fire reclamation projects across the Rocky Mountain region.",
    },
    {
        question: "Do you install athletic fields and sports turf?",
        answer: "We do. Athletic field establishment through hydroseeding is a cost-effective alternative to sodding for schools, parks, and recreational facilities. We use sport-specific turf seed blends designed for high traffic and quick recovery. Combined with proper soil preparation and our aftercare guidance, hydroseeded athletic fields can be game-ready in as little as 8–12 weeks.",
    },
    {
        question: "What areas does Summit Seeding serve?",
        answer: "We are based in South Jordan, Utah, and serve the entire state of Utah as well as the broader Intermountain West and Rocky Mountain region. Our project reach includes residential hydroseeding in the Wasatch Front communities, commercial projects along the I-15 corridor, and remote mine reclamation and land restoration sites throughout Utah, Idaho, Wyoming, and Colorado.",
    },
    {
        question: "How do I prepare my property before hydroseeding?",
        answer: "Preparation is key to great results. We recommend removing debris and large rocks, grading the soil to the desired contour, and loosening the top 2–4 inches of soil. For slope stabilization projects, additional preparation like terracing or erosion blanket installation may be needed. Don't worry — we provide comprehensive site assessment and clear preparation requirements for your contractor to ensure the terrain is perfectly primed for our seeding application, whether it's a simple residential lawn or a complex roadside reclamation project.",
    },
];

export const metadata = {
    title: "Frequently Asked Questions",
    description:
        "Get answers to common questions about hydroseeding, erosion control, land reclamation, slope stabilization, drill seeding, and more from Summit Seeding.",
    openGraph: {
        title: "Frequently Asked Questions | Summit Seeding",
        description:
            "Answers to the most common questions about hydroseeding, erosion control, seeding methods, and land reclamation services in Utah.",
    },
};

export default function FAQPage() {
    const faqJsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
            },
        })),
    };

    return (
        <div className="bg-white py-24 sm:py-32">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-3xl lg:mx-0">
                    <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Frequently Asked Questions
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Everything you need to know about hydroseeding, erosion control, seeding methods, and land reclamation. Can&apos;t find what you&apos;re looking for?{" "}
                        <Link href="/contact" className="text-primary-600 hover:text-primary-500 font-semibold transition-colors">
                            Reach out to our team
                        </Link>.
                    </p>
                </div>

                <div className="mx-auto mt-16 max-w-3xl divide-y divide-gray-200">
                    {faqs.map((faq, index) => (
                        <details
                            key={index}
                            className="group py-6 [&_summary::-webkit-details-marker]:hidden"
                        >
                            <summary className="flex w-full cursor-pointer items-start justify-between text-left text-gray-900 hover:text-primary-700 transition-colors">
                                <h2 className="text-base font-semibold leading-7 pr-6">
                                    {faq.question}
                                </h2>
                                <span className="ml-6 flex h-7 items-center flex-shrink-0">
                                    <svg
                                        className="h-5 w-5 transform transition-transform duration-200 group-open:rotate-45"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="2"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
                                </span>
                            </summary>
                            <div className="mt-4 pr-12">
                                <p className="text-base leading-7 text-gray-600">
                                    {faq.answer}
                                </p>
                            </div>
                        </details>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="mt-24 rounded-3xl bg-primary-900 px-6 py-16 sm:px-16">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-serif font-bold tracking-tight text-white sm:text-4xl">
                            Still have questions?
                        </h2>
                        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-200">
                            Our team is happy to discuss your project in detail and provide a free, no-obligation quote for any of our services.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <Link
                                href="/contact"
                                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary-900 shadow-sm hover:bg-primary-50 transition-all hover:scale-105"
                            >
                                Request a Quote
                            </Link>
                            <Link href="/services" className="text-sm font-semibold leading-6 text-white hover:text-primary-200 transition-colors">
                                Explore Our Services <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
