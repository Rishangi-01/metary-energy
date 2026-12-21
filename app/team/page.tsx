import OurTeam from "@/components/team/OurTeam";
import TeamBanner from "@/components/team/TeamBanner";

export default function Team() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TeamBanner />
      <OurTeam />
    </div>
  );
}
