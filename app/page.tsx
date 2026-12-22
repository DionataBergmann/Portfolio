import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Timeline } from "@/components/timeline";
import { getEducation, getExperience, getProjects } from "@/lib/content";

export default function HomePage() {
  return (
    <main className="flex flex-col">
      <section id="home">
        <Hero />
      </section>
      <section id="experiencia">
        <Timeline titleKey="experience.title" entries={getExperience()} />
      </section>
      <section id="educacao">
        <Timeline titleKey="education.title" entries={getEducation()} />
      </section>
      <section id="projetos">
        <Projects projects={getProjects()} />
      </section>
      <section id="sobre">
        <About />
      </section>
      <section id="contato">
        <Contact />
      </section>
    </main>
  );
}
