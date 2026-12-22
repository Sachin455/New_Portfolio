import { SiPython, SiFastapi, SiFlask, SiDjango, SiPostgresql, SiMongodb, SiDocker, SiPytest, SiFlutter, SiReact, SiGit } from "react-icons/si";

const TOOLS = [
  ["Python", SiPython, "#3776AB"], ["FastAPI", SiFastapi, "#009688"], ["Flask", SiFlask, "#334155"],
  ["PostgreSQL", SiPostgresql, "#4169E1"], ["Docker", SiDocker, "#2496ED"], ["Django", SiDjango, "#0C6B4A"],
  ["pytest", SiPytest, "#0A9EDC"], ["MongoDB", SiMongodb, "#3F9142"], ["Flutter", SiFlutter, "#0284C7"],
  ["React", SiReact, "#0891B2"], ["Git", SiGit, "#E44C30"],
];

const Row = ({ hidden }) => (
  <ul aria-hidden={hidden} className={`flex shrink-0 ${hidden ? "strip-copy" : ""}`}>
    {TOOLS.map(([name, Icon, color]) => (
      <li key={name} className="flex items-center gap-3 px-7 font-inter text-lg text-gray-800 whitespace-nowrap">
        <Icon aria-hidden="true" className="text-3xl" style={{ color }} />
        {name}
      </li>
    ))}
  </ul>
);

export const TechStrip = () => (
  <section aria-label="Tools I use" className="relative py-7 border-y border-sky-100 bg-white/60 overflow-hidden strip-fade">
    <div className="strip flex w-max"><Row /><Row hidden /></div>
  </section>
);
