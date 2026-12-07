'use client';
import CourseHome from '@/components/course/CourseHome';
import { PYTHON_COURSE_CONFIG } from '@/lib/data/pythonCourseConfig.mjs';

export default function Page() {
  return <CourseHome config={PYTHON_COURSE_CONFIG} />;
}
