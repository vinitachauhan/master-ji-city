'use client';
import CourseLesson from '@/components/course/CourseLesson';
import { HTML_COURSE_CONFIG } from '@/lib/data/htmlCourseConfig.mjs';

export default function Page() {
  return <CourseLesson config={HTML_COURSE_CONFIG} />;
}
