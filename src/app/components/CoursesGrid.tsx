import { createClient } from "@supabase/supabase-js";
import CourseTile from "./CourseTile";

interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

async function getCourses(): Promise<Course[]> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);
  return data ?? [];
}

export default async function CoursesGrid() {
  let courses: Course[] = [];
  let fetchError = false;

  try {
    courses = await getCourses();
  } catch {
    fetchError = true;
  }

  if (fetchError) {
    return (
      <div
        className="rounded-2xl p-6 text-sm"
        style={{ backgroundColor: "var(--bg-card)", border: "1px solid rgba(239,68,68,0.3)", color: "#f87171" }}
      >
        Failed to load courses. Please check your database connection.
      </div>
    );
  }

  return (
    <section>
      <p
        className="text-xs font-semibold uppercase tracking-widest mb-10 px-1"
        style={{ color: "var(--text-muted)" }}
      >
        Active Courses
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {courses.map((course, i) => (
          <CourseTile key={course.id} course={course} index={i} />
        ))}
      </div>
    </section>
  );
}