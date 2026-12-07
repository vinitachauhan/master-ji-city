'use client';
import CourseLesson from '@/components/course/CourseLesson';
import { JS_COURSE_CONFIG } from '@/lib/data/jsCourseConfig.mjs';

export default function Page() {
  return <CourseLesson config={JS_COURSE_CONFIG} />;
}
