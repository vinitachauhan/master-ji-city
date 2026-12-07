'use client';
import CourseModule from '@/components/course/CourseModule';
import { JS_COURSE_CONFIG } from '@/lib/data/jsCourseConfig.mjs';

export default function Page() {
  return <CourseModule config={JS_COURSE_CONFIG} />;
}
