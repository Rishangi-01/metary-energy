import ProjectsBanner from "@/components/projects/ProjectsBanner";
import ProjectsCard from "@/components/projects/ProjectsCard";

export default function Projects() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ProjectsBanner />
      <ProjectsCard />
    </div>
  );
}
