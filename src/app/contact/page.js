import ContactForm from "@/components/ContactForm";

export const metadata = {
    title: "Request a Quote",
    description: "Request a quote for your hydroseeding or land reclamation project. Contact Summit Seeding today.",
};

export default function ContactPage() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">Contact Summit Seeding</h1>
                    <p className="mt-2 text-lg leading-8 text-gray-600">
                        Tell us about your project. Our team is ready to provide a customized solution.
                    </p>
                </div>
                <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-x-8 gap-y-20 lg:grid-cols-2">
                    <div>
                        <h3 className="text-xl font-bold leading-7 text-gray-900">Get in touch</h3>
                        <p className="mt-4 text-base leading-7 text-gray-600">
                            We generally reply to inquiries within 24 hours. For urgent erosion control needs, please call us directly.
                        </p>
                        <dl className="mt-8 space-y-6">
                            <div className="flex gap-x-4">
                                <dt className="flex-none">
                                    <span className="sr-only">Address</span>
                                    <svg className="h-7 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                    </svg>
                                </dt>
                                <dd className="text-base leading-7 text-gray-600">South Jordan, UT 84009</dd>
                            </div>
                            <div className="flex gap-x-4">
                                <dt className="flex-none">
                                    <span className="sr-only">Telephone</span>
                                    <svg className="h-7 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                    </svg>
                                </dt>
                                <dd className="text-base leading-7 text-gray-600"><a href="tel:+14357098003" className="hover:text-gray-900">(435) 709-8003</a></dd>
                            </div>

                        </dl>
                    </div>
                    <ContactForm subject="New Quote Request — Summit Seeding Website" nameLabel="Name" />
                </div>
            </div>
        </div>
    );
}
