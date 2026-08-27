import { getIcon, site, SectionProps, OurValuesData } from "@/data";

export default function OurValues(
  {
    data: data,
    className: className
  }: SectionProps<OurValuesData> = {}
) {
  const ourValues = data || site.ourValues;
  return (
    <section className="relative w-full bg-[#0d1f19] text-white ls-section overflow-hidden">
      {/* Background Image Overlay with Opacity */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url('${ourValues.backgroundImage}')`,
        }}
      />

      <div className="relative ls-container flex flex-col items-center text-center z-10">
        {/* Section Header Tag */}
        <div className="flex items-center gap-3 mb-3">
          <span className="w-6 h-[1px] bg-[#c5a059]" />
          <span className="ls-tagline">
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
          {ourValues.items.map((item: any) => {
            const isCustomIcon = item.icon?.startsWith("/");
            const IconComponent = !isCustomIcon ? getIcon(item.icon) : null;
            return (
              <div
                key={item.title}
                className="flex flex-col items-center px-6 py-8 sm:py-6"
              >
                {/* Icon */}
                <div className="mb-6 text-[#c5a059] flex items-center justify-center h-16 w-16">
                  {isCustomIcon ? (
                    <img src={item.icon} alt={item.title} className="w-16 h-16 object-contain filter invert-[.75] sepia-[.4] saturate-[.8] hue-rotate-[0deg] brightness-[.9] contrast-[.9]" style={{ filter: 'brightness(0) saturate(100%) invert(75%) sepia(35%) saturate(709%) hue-rotate(5deg) brightness(88%) contrast(85%)' }} />
                  ) : (
                    IconComponent && <IconComponent size={56} strokeWidth={1.25} />
                  )}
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
