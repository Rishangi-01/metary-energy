import OurClientsBanner from "@/components/our-clients/OurClientsBanner";
import OurClientSec from "@/components/our-clients/OurClientSec";

export default function OurClients() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <OurClientsBanner />
      <OurClientSec />
    </div>
  );
}
