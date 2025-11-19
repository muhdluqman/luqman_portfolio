import { ClipboardList, Activity, Users, Server, Receipt, Clock } from "lucide-react";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const items = [
    {
      title: "POS System Development",
      desc: "Custom POS with barcode scanners, receipt printers, hardware integrations, offline mode.",
      icon: Receipt,
    },
    {
      title: "Healthcare App & Web (Duopharma)",
      desc: "Healthcare workflow solutions including patient modules and secure APIs.",
      icon: Activity,
    },
    {
      title: "Attendance Tracking App",
      desc: "GPS geofence attendance, QR check-in, biometric support and real-time sync.",
      icon: Clock,
    },
    {
      title: "Jobcard Management System",
      desc: "Task assignments, offline mode, push notifications, and dashboard analytics.",
      icon: ClipboardList,
    },
    {
      title: "Community App",
      desc: "Community communication app with announcements and membership features.",
      icon: Users,
    },
    {
      title: "Backend API Development",
      desc: ".NET + MS SQL REST APIs with authentication, reporting and mobile integration.",
      icon: Server,
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-12 text-center">My Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {items.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}