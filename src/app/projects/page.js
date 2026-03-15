import GalleryView from "@/components/gallery/GalleryView";

const projects = [
    { id: 1, src: "/images/gallery-residential.png", alt: "Residential hydroseeding on a steep slope" },
    { id: 2, src: "/images/erosion-control.png", alt: "Erosion control wattles installation" },
    { id: 3, src: "/images/gallery-industrial.png", alt: "Post-mining land reclamation project" },
    { id: 4, src: "/images/reclaimed-mountain-valley-hydroseeded-native-grasses-restoration.jpg", alt: "Mountain landscape restoration" },
    { id: 5, src: "/images/gallery-commercial.png", alt: "Commercial office park lawn establishment" },
    { id: 6, src: "/images/hydroseeding.png", alt: "Large scale hydroseeding application" },
    { id: 7, src: "/images/land-reclamation.png", alt: "Native wildflower seeding and restoration" },
    { id: 8, src: "/images/slope-stabilization-project.jpg", alt: "Steep terrain slope stabilization" },
    { id: 9, src: "/images/field-rehabilitation-seeding.jpg", alt: "Field rehabilitation and seeding" },
];

export const metadata = {
    title: "Projects & Portfolio",
    description: "View our portfolio of completed hydroseeding and erosion control projects.",
};

export default function ProjectsPage() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:max-w-5xl lg:mx-0">
                    <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">Projects</h1>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        See the results of our precision and dedication. From small residential slopes to massive industrial reclamation.
                    </p>
                </div>
                <GalleryView projects={projects} />
            </div>
        </div>
    );
}
