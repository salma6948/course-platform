import Link from "next/link";

type Course = {
  id: string;
  title: string;
  slug: string;
  subtitle: string | null;
  price_cents: number;
  currency: string;
  is_free: boolean;
};

type Props = {
  course: Course;
};

// Fixed color palette (Tailwind-safe)
const titleColors = [
  "text-emerald-400",
  "text-sky-400",
  "text-violet-400",
  "text-rose-400",
  "text-amber-400",
  "text-cyan-400",
];

// Deterministic color based on title
function getTitleColor(title: string) {
  const index =
    title
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    titleColors.length;

  return titleColors[index];
}

// Get initials for thumbnail
function getInitials(title: string) {
  return title
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function CourseCard({ course }: Props) {
  const titleColor = getTitleColor(course.title);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      {/* Fake thumbnail */}
      <div className="flex h-40 items-center justify-center bg-black">
        <span className={`text-3xl font-bold ${titleColor}`}>
          {getInitials(course.title)}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h2 className={`text-lg font-semibold ${titleColor}`}>
          {course.title}
        </h2>

        {course.subtitle && (
          <p className="mt-1 text-sm text-zinc-600 line-clamp-2">
            {course.subtitle}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-sm font-medium text-zinc-800">
            {course.is_free
              ? "Free"
              : `${course.price_cents / 100} ${course.currency}`}
          </span>

          <Link
            href={`/courses/${course.slug}`}
            className="text-sm font-medium text-zinc-900 hover:underline"
          >
            View →
          </Link>
        </div>
      </div>
    </div>
  );
}
