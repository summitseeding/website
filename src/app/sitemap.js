import { posts } from "@/data/posts";
import { servicePages } from "@/data/servicePages";

export default function sitemap() {
    const baseUrl = 'https://summitseeding.com';

    // Static routes
    const routes = [
        '',
        '/services',
        '/projects',
        '/blog',
        '/customer-hub',
        '/customer-hub/hydroseeding-aftercare',
        '/customer-hub/erosion-control-care',
        '/customer-hub/lawn-slope-care-tips',
        '/customer-hub/native-wildflower-seed-care',
        '/faq',
        '/contact',
        '/privacy-policy',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: route === '' ? 1 : 0.8,
    }));

    // Dynamic service routes
    const serviceRoutes = servicePages.map((service) => ({
        url: `${baseUrl}/services/${service.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.9,
    }));

    // Dynamic blog routes
    const blogRoutes = posts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.date), // Use post date as last modified
        changeFrequency: 'yearly', // Articles don't change often
        priority: 0.7,
    }));

    return [...routes, ...serviceRoutes, ...blogRoutes];
}
