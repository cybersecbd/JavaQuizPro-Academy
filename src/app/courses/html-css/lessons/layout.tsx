
import type { ReactNode } from "react";
import LessonProgress from "@/components/LessonProgress";

export default function LessonsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <LessonProgress />
      {children}
    </>
  );
}
