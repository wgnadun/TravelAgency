import { SocialLinks } from "./social-icons";

export function SocialFloatingBar() {
  return (
    <div className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/15 bg-brand-950/50 p-2 shadow-2xl backdrop-blur-md md:block">
      <SocialLinks className="flex-col" />
    </div>
  );
}
