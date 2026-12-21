export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-2 leading-none ${className}`}>
      <span className="font-serif text-xl font-semibold tracking-[.18em]">LA BODEGA</span>
      <span className="font-script text-2xl text-cobre">de la casona</span>
    </span>
  );
}
