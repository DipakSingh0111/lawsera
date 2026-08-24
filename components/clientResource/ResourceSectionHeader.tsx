export default function ResourceSectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-8">
      <h3 className="text-2xl md:text-[28px] font-serif font-bold text-[#111111] mb-2">
        {title}
      </h3>
      <div className="w-10 h-0.5 bg-[#cda872]"></div>
    </div>
  );
}
