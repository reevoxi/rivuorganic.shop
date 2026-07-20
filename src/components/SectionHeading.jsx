export default function SectionHeading({ eyebrow, title, description, center = true, light = false }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <span
          className={`inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest ${
            light ? "bg-white/15 text-white" : "bg-organic-100 text-organic-700"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight ${
          light ? "text-white" : "text-organic-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base ${light ? "text-white/70" : "text-organic-900/60"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
