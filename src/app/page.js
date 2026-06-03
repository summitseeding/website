import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Native Grass Seeding",
    description: "Restoring landscapes with locally adapted native grasses and wildflowers for long-term ecological health and natural beauty.",
    image: "/images/field-rehabilitation-seeding.jpg",
    imageAlt: "Native grass seeding on a restored landscape",
    href: "/services",
  },
  {
    title: "Turfgrass Seeding",
    description: "Establishing lush, durable lawns and sports turf using TWCA premium seed blends tailored to your climate and soil conditions.",
    image: "/images/hydroseeding.png",
    imageAlt: "Turfgrass hydroseeding application on a residential property",
    href: "/services",
  },
  {
    title: "Erosion Control",
    description: "Sustainable bonded fiber matrix erosion control that protects land from water and wind damage while providing a safer, wildlife-friendly alternative to erosion control blankets.",
    image: "/images/erosion-control.png",
    imageAlt: "Erosion control blankets installed on a steep slope",
    href: "/services",
  },
];

export const metadata = {
  title: "Expert Hydroseeding & Erosion Control",
  description:
    "Summit Seeding offers professional hydroseeding, erosion control, and land reclamation services in Utah and the Rocky Mountain region. Request a quote today.",
  openGraph: {
    title: "Expert Hydroseeding & Erosion Control",
    description:
      "Expert hydroseeding, erosion control, and land reclamation services. Serving homeowners and contractors in Utah.",
    images: ["/images/reclaimed-mountain-valley-hydroseeded-native-grasses-restoration.jpg"],
  },
};

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate overflow-hidden pt-24 text-white min-h-[45vh] flex items-center">
        <Image
          src="/images/reclaimed-mountain-valley-hydroseeded-native-grasses-restoration.jpg"
          alt="Restored mountain ecosystem with a winding river and meandering trail through a native landscape"
          fill
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 to-black/30" /> {/* Enhanced overlay */}

        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8 lg:py-28 animate-fade-in-up">
          <div className="mx-auto max-w-2xl lg:max-w-4xl lg:mx-0">
            <h1 className="text-4xl font-serif font-bold tracking-tight sm:text-6xl text-shadow-lg break-words leading-tight">
              Practical Reclamation, <br />
              <span className="text-primary-400">Proven Results.</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-100 max-w-[570px] text-shadow-sm font-medium">
              From residential turfgrass to large-scale reclamation, Summit Seeding sets the standard for hydroseeding and restoration across the Rocky Mountain Region.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/contact"
                className="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 transition-all hover:scale-105"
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

      {/* Services Section */}
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-4xl text-center">
          <h2 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">Our Expertise</h2>
          <p className="mt-6 text-lg leading-8 text-gray-600 max-w-[490px] lg:max-w-[544px] mx-auto">
            We bring decades of seeding, restoration, and field application experience to every project.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="flex flex-col items-start justify-between hover:translate-y-[-4px] transition-transform duration-300">
              <div className="group/link flex flex-col flex-1">
                <Link href={service.href} className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl bg-gray-100 shadow-md block">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/link:scale-110"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover/link:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <p className="text-sm font-medium text-white">Learn more about {service.title} &rarr;</p>
                  </div>
                </Link>
                <h3 className="mt-3 text-lg font-semibold leading-6 text-primary-900 group-hover/link:text-primary-600 transition-colors">
                  <Link href={service.href}>
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-5 line-clamp-4 text-sm leading-6 text-gray-600">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-primary-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-none text-center">
            <h2 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">What Our Clients Say</h2>
            <p className="mt-2 text-lg leading-8 text-gray-600 lg:whitespace-nowrap">
              Trusted by homeowners, developers, general contractors and municipalities across the region.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  body: "Summit Seeding did an excellent job with the hydroseeding on our project. Their team was knowledgeable, safety‑focused, and consistently followed through to make sure the work was done right. We appreciated their attention to detail and commitment to delivering a quality product!",
                  author: "James Robinson",
                  role: "Project Manager, Staker Parson Materials & Construction"
                },
                {
                  body: "Darrell and his team at Summit Seeding are excellent to work with. They are responsive, knowledgeable, and consistently do a great job taking care of our projects. I highly recommend them to anyone looking for a dependable and professional partner.",
                  author: "Danny Knighton",
                  role: "Cutting Edge Landscapes"
                },
                {
                  body: "Excellent service on our large-scale erosion control project. The team was professional and the native seed mix they recommended comes in beautifully every year.",
                  author: "David R.",
                  role: "Municipal Parks Director"
                },
              ].map((testimonial) => (
                <div key={testimonial.author} className="flex">
                  <figure className="flex flex-col justify-between rounded-2xl bg-white p-8 text-sm leading-6 shadow-sm ring-1 ring-gray-900/5 hover:shadow-md transition-shadow">
                    <blockquote className="text-gray-900">
                      <p>“{testimonial.body}”</p>
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-x-4">
                      <div>
                        <div className="font-semibold text-gray-900">{testimonial.author}</div>
                        <div className="text-gray-600">{testimonial.role}</div>
                      </div>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative isolate overflow-hidden bg-primary-900 py-20 sm:py-28">
        <div className="px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-serif font-bold tracking-tight text-white sm:text-4xl">
              Ready to transform your landscape?
              <br />
              Let&apos;s build something sustainable together.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-200">
              Whether it&apos;s a small slope or a massive reclamation project, our team is equipped to handle it with expertise and efficiency.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/contact"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary-900 shadow-sm hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all hover:scale-105"
              >
                Start Your Project
              </Link>
              <Link href="/projects" className="text-sm font-semibold leading-6 text-white hover:text-primary-200 transition-colors">
                View Our Work <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
