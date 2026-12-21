import MissionVisionBanner from "@/components/mission-vision/MissionVisionBanner";
import MissionVisionSec from "@/components/mission-vision/MissionVisionSec";

export default function MissionVision() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <MissionVisionBanner />
      <MissionVisionSec />
    </div>
  );
}
