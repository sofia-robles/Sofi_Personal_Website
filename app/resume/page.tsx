const links = [
    { label: "Personal GitHub", href: "https://github.com/sofia-robles" },
    { label: "University GitHub", href: "https://github.com/robles-sofia" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sofianrobles/" },
];

const education = [
    {
        school: "Oklahoma State University",
        study: "B.S. in Computer Science, Minor in Psychology",
        years: "2025 - Present",
        gpa: "3.73",
    },
    {
        school: "Washington University in St. Louis",
        study: "Coursework for B.S. in Computer Science, Coursework for Minor in Psychology",
        years: "2023 - 2025",
    },
];

const experience = [
    {
        company: "SageNet",
        role: "AI & Business Analytics Intern",
        dates: "2026 - Present",
        about: "Built a Power BI report with automated alerts that warn teams when clients are projected to or have already gone over their cellular plans, saving time and money. I also create reports, clean and organize data, and build then test AI tools for internal teams.",
    },
    {
        company: "Target",
        role: "Fulfillment Expert / Sales Associate",
        dates: "2023 - 2024",
        about: "Processed sales and organized inventory while working with a team to meet daily goals.",
    },
    {
        company: "Starbucks (Inside Target)",
        role: "Barista",
        dates: "2024",
        about: "Handled orders, payments, and customer issues in a fast-paced environment.",
    },
    {
        company: "Marble Slab Creamery",
        role: "Team Member",
        dates: "2022 - 2023",
        about: "Prepared and served food product, and handled opening, closing, and cash procedures.",
    },
];

export default function Resume() {
    return(
    <main className="max-w-2xl mx-auto px-8 py-16">
        <h1 className="text-4xl font-bold mb-4 text-center">Resume</h1>
        
        <ul>
            {links.map((link) => (
                <li key={link.href}>
                    <a href={link.href} className="underline flex justify-center" target="_blank" rel="noopener noreferrer">
                        {link.label}
                    </a>
                </li>
            ))}
        </ul>

        {/* education card */}
        <div className="rounded-3xl bg-gradient-to-br from-cloud via-cloud/30 to-cream p-12 shadow-lg shadow-denim/20 m-8">
            <h2 className="text-2xl font-semibold text-center mb-8">Education</h2>
            {education.map((item) => (
                <div key={item.school} className="mb-6 text-center">
                    <h3 className="font-bold">{item.school}</h3>
                    <p>{item.study}</p>
                    <p className="text-sm">{item.years}</p>
                    {item.gpa && <p className="text-sm">GPA: {item.gpa}</p>}
                </div>
            ))}
        </div>

        {/* experience card */}
        <div className="rounded-3xl bg-gradient-to-br from-cloud via-cloud/30 to-cream p-12 shadow-lg shadow-denim/20 m-8">
            <h2 className="text-2xl font-semibold text-center mb-8">Experience</h2>
            {experience.map((item) => (
                <div key={item.company} className="mb-6 text-center">
                    <h3 className="font-bold">{item.company}</h3>
                    <p>{item.role}</p>
                    <p className="text-sm">{item.dates}</p>
                    <p>{item.about}</p>
                </div>
            ))}
        </div>

    </main>
    );
}