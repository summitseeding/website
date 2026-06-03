import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
            <h1 className="text-9xl font-serif font-bold text-gray-200">404</h1>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl font-serif">
                Page not found
            </h2>
            <p className="mt-6 text-base leading-7 text-gray-600 max-w-md mx-auto">
                Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or deleted.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link
                    href="/"
                    className="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                >
                    Go back home
                </Link>
                <Link href="/contact" className="text-sm font-semibold text-gray-900">
                    Contact support <span aria-hidden="true">&rarr;</span>
                </Link>
            </div>
        </div>
    );
}
