import CoursesList from "@/components/CoursesList";

export default function CoursesPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-8 text-3xl font-bold">All Courses</h1>
      <CoursesList />
    </main>
  );
}

