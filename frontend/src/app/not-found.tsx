import Link from "next/link";
import { Band, primaryLink } from "@/components/common/blocks";

export default function NotFound() {
  return (
    <>
    <div className="h-[76px] bg-brand-950" />
    <Band className="text-center">
      <h1 className="font-display text-3xl font-normal">Page not found</h1>
      <p className="mt-2 text-stone-600">The page you are looking for has moved or does not exist.</p>
      <Link href="/" className={`${primaryLink} mt-6`}>Back to home</Link>
    </Band>
    </>
  );
}
