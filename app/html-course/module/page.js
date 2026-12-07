'use client';
import CourseModule from '@/components/course/CourseModule';
import { HTML_COURSE_CONFIG } from '@/lib/data/htmlCourseConfig.mjs';

export default function Page() {
  return <CourseModule config={HTML_COURSE_CONFIG} />;
}
