import { Course } from '@/types/Course';

export function makeCourseMock(override: Partial<Course> = {}): Course {
  return {
    id: '123',
    name: 'any name',
    createdAt: new Date(),
    isPublished: true,
    ...override
  }
}
