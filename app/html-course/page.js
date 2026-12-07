'use client';
import CourseHome from '@/components/course/CourseHome';
import { HTML_COURSE_CONFIG } from '@/lib/data/htmlCourseConfig.mjs';

export default function Page() {
  return <CourseHome config={HTML_COURSE_CONFIG} />;
}
