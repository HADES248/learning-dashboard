export default function SkeletonTile() {
  return (
    <section>
      <div className="h-4 w-32 rounded mb-3 skeleton" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="rounded-2xl p-5 flex flex-col gap-4 skeleton" style={{ minHeight: 140 }}>
            <div className="h-8 w-8 rounded-xl skeleton" />
            <div className="h-4 w-3/4 rounded skeleton" />
            <div className="h-1.5 w-full rounded-full skeleton" />
          </div>
        ))}
      </div>
    </section>
  );
}