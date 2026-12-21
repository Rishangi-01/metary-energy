import TeamDetailsBanner from "@/components/team/TeamDetailsBanner";
import TeamDetailSec from "@/components/team/TeamDetailSec";

export default function TeamDetails() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TeamDetailsBanner />
      <TeamDetailSec />
    </div>
  );
}
