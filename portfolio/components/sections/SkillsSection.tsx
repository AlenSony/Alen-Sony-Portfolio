import { IconCloud } from "@/components/ui/interactive-icon-cloud";
import {
  siPython, siC, siOpencv, siUltralytics, siReact, siNextdotjs, siTailwindcss, siNodedotjs,
  siExpress, siSequelize, siPostgresql, siMongodb, siSupabase, siDocker, siGit, siShopify,
} from "simple-icons";

const skills = [
  { name: "Python", icons: [siPython], group: "Languages & systems" },
  { name: "C / Systems", icons: [siC], group: "Languages & systems" },
  { name: "OpenCV / YOLO", icons: [siOpencv, siUltralytics], group: "Languages & systems" },

  { name: "React", icons: [siReact], group: "Frontend" },
  { name: "Next.js", icons: [siNextdotjs], group: "Frontend" },
  { name: "Tailwind CSS", icons: [siTailwindcss], group: "Frontend" },

  { name: "Node.js", icons: [siNodedotjs], group: "Backend & data" },
  { name: "Express.js", icons: [siExpress], group: "Backend & data" },
  { name: "Sequelize", icons: [siSequelize], group: "Backend & data" },
  { name: "PostgreSQL", icons: [siPostgresql], group: "Backend & data" },
  { name: "MongoDB", icons: [siMongodb], group: "Backend & data" },
  { name: "Supabase", icons: [siSupabase], group: "Backend & data" },

  { name: "Docker", icons: [siDocker], group: "Tooling" },
  { name: "Git", icons: [siGit], group: "Tooling" },
  { name: "Shopify", icons: [siShopify], group: "Tooling" },
] as const;

const groups = [
  "Frontend",
  "Backend & data",
  "Languages & systems",
  "Tooling",
] as const;

// Keep the icon catalog on the build side of the static export.
const icons = skills.flatMap(skill =>
  skill.icons.map(({ slug, path, hex, title }) => ({ slug, path, hex, title })),
);

export default function SkillsSection() {
  return (
    <section id="tech-stack" className="chapter">
      <div className="wrap split skills">
        <div>
          <h2>Skills &amp; tools</h2>
          {groups.map(group => (
            <div key={group}>
              <h3>{group}</h3>
              <ul className="tags">
                {skills.filter(skill => skill.group === group).map(skill => (
                  <li key={skill.name}>{skill.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="orb" aria-hidden="true"><IconCloud icons={icons} /></div>
      </div>
    </section>
  );
}
