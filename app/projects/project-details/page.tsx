import ProjectDetailBanner from "@/components/projects/ProjectDetailBanner";
import ProjectDetailSec from "@/components/projects/ProjectDetailSec";

export default function ProjectDetails() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ProjectDetailBanner />
      <ProjectDetailSec />
    </div>
  );
}
