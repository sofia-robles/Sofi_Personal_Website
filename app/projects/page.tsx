const projects = [
    {
        title: "PocketLedger",
        description: "A personal finance web app designed to help students track their spending, manage monthly budgets, and organize transactions using AI. I worked on the backend with a team, including login, budgets, CSV import, and AI integration.",
        tech: ["Java", "Spring Boot", "MySQL", "Google Gemini API"],
        href: "https://github.com/sofia-robles/PocketLedger_Project",
    },
    {
        title: "Solarxplore",
        description: "An educational, interactive solar system website.",
        tech: ["React", "JavaScript", "CSS", "Vite", "NASA API"],
        href: "https://github.com/sofia-robles/Solarxplore",
    },
    {
        title: "Momentum",
        description: "A habit-tracking productivity app that helps users build consistency in their desired habits, built with a team. I worked on the UI/UX.",
        tech: ["Swift", "SwiftUI", "Swift Charts"],
        href: "https://github.com/sofia-robles/Momentum",
    },
    {
        title: "Personal Website",
        description: "My portfolio site, built while learning React and Next.js.",
        tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
        href: "https://github.com/sofia-robles/Sofi_Personal_Website",
    }
]

export default function Projects() {
    return (
        <main className="max-w-2xl mx-auto px-8 py-16">
            <h1 className="text-4xl font-bold mb-8 text-center">Projects</h1>
            {projects.map((project) => (
                // card for each project (div)
                <div key={project.title} className="bg-cloud p-6 mb-6 rounded-3xl">
                <h2 className="font-bold text-center">{project.title}</h2>
                <p className="text-center">{project.description}</p>

                {/* link per project */}
                <div className="text-center mt-4">
                    <a href={project.href} className="text-navy underline" target="_blank" rel="noopener noreferrer">
                        View on GitHub
                    </a>
                </div>

                {/* next map for tech stack per project */}
                <div className="flex flex-wrap gap-3 mt-4 justify-center">
                    {project.tech.map((item) => (
                        <span key={item} className="bg-petal px-3 py-1 rounded-full text-sm">{item}</span>
                    ))}
                </div>
                </div>
            ))}
        </main>
    );
}