import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-32 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
        404 · Trail Not Found
      </p>
      <h1 className="mt-3 font-serif text-5xl font-normal text-[#151412]">
        This Path Leads Off the Map
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[#5E5950]">
        The page or footwear silhouette you are looking for may have moved.
        Return to the collection to continue exploring PAILA.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-flex items-center gap-2 bg-[#151412] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] hover:bg-[#A67C3B]"
      >
        Explore Footwear
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
