import SkeletonTile from "./components/SkeletonTile";

export default function Loading() {
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: "var(--bg-base)" }}>
      <div className="w-16 md:w-56 shrink-0" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          <div className="lg:col-span-2 h-48 skeleton" />
          <div className="lg:col-span-1 h-48 skeleton" />
          <div className="lg:col-span-3">
            <SkeletonTile />
          </div>
        </div>
      </main>
    </div>
  );
}