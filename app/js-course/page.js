'use client';
import CourseHome from '@/components/course/CourseHome';
import { JS_COURSE_CONFIG } from '@/lib/data/jsCourseConfig.mjs';

export default function Page() {
  return <CourseHome config={JS_COURSE_CONFIG} />;
}
