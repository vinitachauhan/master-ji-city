'use client';
import CourseModule from '@/components/course/CourseModule';
import { PYTHON_COURSE_CONFIG } from '@/lib/data/pythonCourseConfig.mjs';

export default function Page() {
  return <CourseModule config={PYTHON_COURSE_CONFIG} />;
}
