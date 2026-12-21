import TermsAndConditionsBanner from "@/components/terms-and-conditions/TermsAndConditionsBanner";
import TermsConditionsSec from "@/components/terms-and-conditions/TermsConditionsSec";

export default function TermsAndConditions() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TermsAndConditionsBanner />
      <TermsConditionsSec />
    </div>
  );
}
