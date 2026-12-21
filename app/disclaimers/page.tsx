import DisclaimersBanner from "@/components/disclaimers/DisclaimersBanner";
import DisclaimerSec from "@/components/disclaimers/DisclaimerSec";


export default function Disclaimers() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <DisclaimersBanner />
      <DisclaimerSec />
    </div>
  );
}
