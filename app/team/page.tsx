import Section from "@/components/Section";
import TeamMemberCard from "@/components/TeamMemberCard";

// Mock Data for Team Members
const teamMembers = [
    {
        id: 1,
        name: "Andrew Broughton",
        title: "Operations Co-lead",
        imageSrc: "/team/andrew.png"
    },
    {
        id: 2,
        name: "Lily Egenrieder",
        title: "Operations Co-lead",
        imageSrc: "/team/VAISI_Logo.jpg"
    },
    {
        id: 3,
        name: "Elias Krasny",
        title: "Co-President",
        imageSrc: "/team/elias.jpeg"
    },
    {
        id: 4,
        name: "Nia Mucher",
        title: "Co-President",
        imageSrc: "/team/nia_mucher.jpg"
    }
];

export default function TeamPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Section className="bg-slate-50">
                <h1 className="text-4xl font-bold text-primary mb-4 text-center">Our Team</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {teamMembers.map((member) => (
                        <TeamMemberCard
                            key={member.id}
                            name={member.name}
                            title={member.title}
                            imageSrc={member.imageSrc}
                        />
                    ))}
                </div>
            </Section>
        </div>
    );
}
