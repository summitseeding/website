import Link from "next/link";
import Image from "next/image";

const services = [
    {
        title: "Native Grass Seeding",
        slug: "native-grass-seeding",
        description: "We specialize in planting locally adapted native grasses and wildflowers that thrive in Utah's diverse climates. Whether you're restoring rangeland, reclaiming a disturbed site, or creating a low-maintenance natural landscape, our custom native seed mixes promote lasting ecological health, support pollinators, and reduce long-term maintenance costs.",
        image: "/images/field-rehabilitation-seeding.jpg",
        imageAlt: "Native grass seeding on a restored landscape",
    },
    {
        title: "Turfgrass Seeding",
        slug: "turf-grass-seeding",
        description: "From residential lawns to commercial properties and athletic fields, our hydroseeding process delivers lush, uniform turf at a fraction of the cost of sod. We offer premium turfgrass blends including TWCA certified options that use 30–40% less water—matched to your soil, sun exposure, and intended use for rapid establishment, strong root systems, and a beautiful, resilient finish.",
        image: "/images/hydroseeding.png",
        imageAlt: "Turfgrass hydroseeding application on a residential property",
    },
    {
        title: "Erosion Control",
        slug: "erosion-control",
        description: "Protecting exposed soil is critical on construction sites, steep slopes, and fire-damaged land. We use bonded fiber matrix (BFM) hydromulch applications to stabilize soil quickly, reduce erosion, and meet SWPPP compliance requirements. Unlike traditional erosion control blankets, BFM provides full soil contact, faster installation, better vegetation establishment, and a safer, wildlife-friendly solution without the long-term issues of netting left on the landscape. Our approach helps prevent sediment runoff, protect waterways, and create stronger long-term revegetation success.",
        image: "/images/erosion-control.png",
        imageAlt: "Erosion control blankets installed on a steep slope",
    },
    {
        title: "Drill Seeding",
        slug: "drill-seeding",
        description: "Drill seeding places seed at precise, consistent depths using mechanical drills — making it the go-to method for large acreage, rangeland restoration, and flat terrain. This technique maximizes seed-to-soil contact and germination rates while minimizing seed waste, delivering reliable stand establishment across open areas.",
        image: "/images/soil-testing-field.jpg",
        imageAlt: "Drill seeding equipment working on open rangeland",
    },
    {
        title: "Broadcast Seeding",
        slug: "broadcast-seeding",
        description: "Broadcast seeding is a versatile, fast-deployment method that spreads seed evenly over the soil surface. It's ideal for overseeding existing vegetation, supplementing other seeding methods, or quickly covering large disturbed areas. When combined with proper mulching and erosion control, broadcast seeding delivers dependable results across a wide range of site conditions.",
        image: "/images/post-construction-seeding.jpg",
        imageAlt: "Broadcast seeding on a post-construction site",
    },
    {
        title: "Land Reclamation",
        slug: "land-reclamation",
        description: "We restore disturbed land — whether impacted by construction, mining, wildfire, or pipeline installation — back to a stable, vegetated state. Our reclamation services include soil amendments, native seed restoration, invasive species management, and long-term monitoring to ensure environmental compliance and lasting ecological recovery.",
        image: "/images/land-reclamation.png",
        imageAlt: "Reclaimed land with newly established vegetation",
    },
];

export const metadata = {
    title: "Hydroseeding & Reclamation Services",
    description: "Explore our comprehensive native grass seeding, turfgrass seeding, erosion control, drill seeding, broadcast seeding, and land reclamation services.",
};

function ServiceCard({ service }) {
    return (
        <div className="flex flex-col h-full">
            <div className="group/link flex flex-col flex-1">
                <Link href={`/services/${service.slug}`} className="relative w-full aspect-[16/9] overflow-hidden rounded-xl bg-gray-100 mb-6 block">
                    <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/link:scale-105"
                        sizes="(min-width: 1024px) 33vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover/link:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300 pointer-events-none">
                        <p className="text-sm font-medium text-white">Learn more about {service.title} &rarr;</p>
                    </div>
                </Link>
                <h3 className="text-lg font-semibold leading-6 text-gray-900 group-hover/link:text-primary-700 transition-colors">
                    <Link href={`/services/${service.slug}`}>
                        {service.title}
                    </Link>
                </h3>
                <p className="mt-4 text-base leading-7 text-gray-600">
                    {service.description}
                </p>
            </div>
            <p className="mt-auto pt-6 relative z-10">
                <Link href="/contact" className="text-sm font-semibold leading-6 text-primary-600 hover:text-primary-500 transition-colors">
                    Request a quote for {service.title} <span aria-hidden="true">→</span>
                </Link>
            </p>
        </div>
    );
}

export default function ServicesPage() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">Our Services</h1>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        We offer a full suite of environmental solutions tailored to the unique challenges of the Rocky Mountain landscape.
                    </p>
                </div>

                {/* Mobile View (Stacked) */}
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:hidden">
                    <dl className="grid grid-cols-1 gap-y-16">
                        {services.map((service) => (
                            <ServiceCard key={service.title} service={service} />
                        ))}
                    </dl>
                </div>

                {/* Desktop View (Row-based for alignment) */}
                <div className="hidden mt-24 lg:block">
                    {/* First Row of Services */}
                    <div className="grid grid-cols-3 gap-x-8">
                        {services.slice(0, 3).map((service) => (
                            <ServiceCard key={service.title} service={service} />
                        ))}
                    </div>

                    {/* Second Row of Services */}
                    <div className="grid grid-cols-3 gap-x-8 mt-20">
                        {services.slice(3, 6).map((service) => (
                            <ServiceCard key={service.title} service={service} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
