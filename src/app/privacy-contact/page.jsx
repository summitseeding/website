import ContactForm from "@/components/ContactForm";

export const metadata = {
    title: "Contact Privacy Team",
    description: "Contact Summit Seeding regarding privacy concerns.",
};

export default function PrivacyContactPage() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">Contact Summit Seeding</h1>
                    <p className="mt-2 text-lg leading-8 text-gray-600 font-semibold">
                        Privacy Policy Inquiry
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-xl">
                    <ContactForm subject="Privacy Inquiry — Summit Seeding Website" nameLabel="Full name" />
                </div>
            </div>
        </div>
    );
}
