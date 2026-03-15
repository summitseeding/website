export default function robots() {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: '/dashboard/', // Example of disallowed path if it existed
        },
        sitemap: 'https://summitseeding.com/sitemap.xml',
    }
}
