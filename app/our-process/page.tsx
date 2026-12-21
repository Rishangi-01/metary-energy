import OurProcessBanner from "@/components/process/OurProcessBanner";
import OurProcessSec from "@/components/process/OurProcessSec";

export default function OurProcess() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <OurProcessBanner />
      <OurProcessSec />
    </div>
  );
}
