import ServiceDetailsBanner from "@/components/services/ServiceDetailsBanner";
import ServiceDetailSec from "@/components/services/ServiceDetailSec";

export default function ServiceDetails() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ServiceDetailsBanner />
      <ServiceDetailSec />
    </div>
  );
}
