"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import CourseCard from "@/components/CourseCard";

type Course = {
  id: string;
  title: string;
  slug: string;
  subtitle: string | null;
  price_cents: number;
  currency: string;
  is_free: boolean;
};

export default function CoursesList() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      const { data } = await supabase
        .from("courses")
        .select("id,title,slug,subtitle,price_cents,currency,is_free")
        .eq("is_published", true)
        .order("title");

      setCourses((data ?? []) as Course[]);
      setLoading(false);
    };

    fetchCourses();
  }, []);

  if (loading) {
    return <p className="text-zinc-500">Loading courses...</p>;
  }

  if (courses.length === 0) {
    return <p className="text-zinc-500">No courses available.</p>;
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
