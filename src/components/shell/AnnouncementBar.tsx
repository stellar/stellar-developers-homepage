import Link from "next/link";
import { docsUrl } from "@/lib/docs";

// Pre-drop announcement bar, linked to the Quantum Readiness docs.
// Cut by removing <AnnouncementBar /> from layout.tsx.
export function AnnouncementBar() {
  return (
    <div className="w-full min-h-10 flex items-center justify-center py-2 text-[13px] leading-[18px] sm:text-[14px]"
         style={{ background: "var(--sds-clr-lilac-03)", color: "var(--sds-clr-gray-12)" }}>
      <p className="px-4 text-center text-balance">
        <span>Add quantum-resistant signers to any Stellar contract account.</span>
        <Link
          href={docsUrl("/build/quantum-readiness")}
          className="ml-2 underline underline-offset-2 whitespace-nowrap"
          style={{ color: "var(--sds-clr-lilac-11)" }}
        >
          See how →
        </Link>
      </p>
    </div>
  );
}
