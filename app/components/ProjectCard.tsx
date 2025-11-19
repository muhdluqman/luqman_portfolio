import type { LucideIcon } from "lucide-react";

type Props = {
  title: string;
  desc: string;
  icon: LucideIcon;
};

export default function ProjectCard({ title, desc, icon: Icon }: Props) {
  return (
    <div
      className="bg-white/6 border border-white/10 rounded-2xl overflow-hidden
                 transition-transform duration-300 hover:-translate-y-3 hover:shadow-2xl
                 shadow-purple-500/20 cursor-pointer"
    >
      {/* Header area gives the icon breathing room and can host an image/thumbnail later */}
      <div
        className="relative h-28 md:h-32 flex items-center justify-center
                   bg-gradient-to-br from-purple-900/5 to-purple-500/5 border-b border-white/5"
      >
        {/* decorative blurred circle for depth */}
        <div className="absolute -top-6 -right-6 w-28 h-28 bg-purple-500/10 rounded-full filter blur-2xl pointer-events-none" />

        {/* icon badge */}
        <div className="z-10 w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-full bg-white/5 border border-white/6">
          <Icon className="w-8 h-8 md:w-10 md:h-10 text-purple-300" />
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-bold text-lg md:text-xl">{title}</h3>
        <p className="text-gray-300 mt-2 text-sm md:text-base">{desc}</p>

        {/* optional area for tags or CTA; remove if you don't want it */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs bg-white/4 px-2 py-1 rounded-md text-gray-200">Full-stack</span>
          <span className="text-xs bg-white/4 px-2 py-1 rounded-md text-gray-200">Mobile</span>
          <span className="text-xs bg-white/4 px-2 py-1 rounded-md text-gray-200">APIs</span>
        </div>
      </div>
    </div>
  );
}