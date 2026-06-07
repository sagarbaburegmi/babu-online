type FeatureCardProps = {
  title: string;
  description: string;
  marker: string;
};

export function FeatureCard({ title, description, marker }: FeatureCardProps) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-white/[0.055] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition duration-300 hover:-translate-y-1 hover:border-amber-200/35 hover:bg-white/[0.075]">
      <div className="mb-5 grid size-12 place-items-center rounded-xl border border-amber-300/25 bg-amber-300/10 text-sm font-black text-amber-200 shadow-[0_0_24px_rgba(245,166,35,0.18)]">
        {marker}
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="mt-3 leading-7 text-zinc-400">{description}</p>
    </article>
  );
}
