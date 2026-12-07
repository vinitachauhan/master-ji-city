'use client';
import CourseLesson from '@/components/course/CourseLesson';
import { PYTHON_COURSE_CONFIG } from '@/lib/data/pythonCourseConfig.mjs';

export default function Page() {
  return <CourseLesson config={PYTHON_COURSE_CONFIG} />;
}
