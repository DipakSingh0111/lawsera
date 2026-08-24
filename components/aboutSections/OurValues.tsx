import { ourValues, getIcon } from "@/data";

export default function OurValues() {
  return (
    <section className="relative w-full bg-[#0d1f19] text-white py-10 px-6 sm:px-12 overflow-hidden">
      {/* Background Image Overlay with Opacity */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url('${ourValues.backgroundImage}')`,
        }}
      />

      <div className="relative max-w-7xl mx-auto flex flex-col items-center text-center z-10">
        {/* Section Header Tag */}
        <div className="flex items-center gap-3 mb-3">
          <span className="w-6 h-[1px] bg-[#c5a059]" />
          <span className="text-[#c5a059] text-[15px] uppercase tracking-[0.25em] font-semibold">
            {ourValues.tagline}
          </span>
          <span className="w-6 h-[1px] bg-[#c5a059]" />
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl sm:text-5xl font-serif tracking-wide text-white mb-16">
          {ourValues.title}{" "}
          <span className="text-[#c5a059]">{ourValues.titleHighlight}</span>
        </h2>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full divide-y sm:divide-y-0 lg:divide-x divide-[#c5a059]/30">
          {ourValues.items.map((item) => {
            const IconComponent = getIcon(item.icon);
            return (
              <div
                key={item.title}
                className="flex flex-col items-center px-6 py-8 sm:py-6"
              >
                {/* Icon */}
                <div className="mb-6 text-[#c5a059]">
                  <IconComponent size={48} strokeWidth={1.25} />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-serif text-white mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-base leading-relaxed max-w-[220px]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
