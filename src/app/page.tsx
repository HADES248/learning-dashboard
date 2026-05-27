import { Suspense } from "react";
import HeroTile from "./components/HeroTile";
import CoursesGrid from "./components/CoursesGrid";
import ActivityTile from "./components/ActivityTile";
import SkeletonTile from "./components/SkeletonTile";

export default function Page() {
  return (
    <main className="p-4 md:p-6 lg:p-8">
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto"
        style={{ padding: "0.5rem" }}
      >
        <section className="lg:col-span-2">
          <HeroTile />
        </section>
        <section className="lg:col-span-1">
          <ActivityTile />
        </section>
        <section className="lg:col-span-3">
          <Suspense fallback={<SkeletonTile />}>
            <CoursesGrid />
          </Suspense>
        </section>
      </div>
    </main>
  );
}