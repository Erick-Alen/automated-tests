import { CourseRepository } from './repositories/CourseRepository'

export async function getCourseById(courseId: string) {
  //This function constructs its own repository.
		if (!courseId.trim()) {
			throw new Error("Invalid course id");
		}
  const courseRepository = new CourseRepository()
  const course = await courseRepository.findById(courseId)
  if (!course) {
    throw new Error('Course not found')
  }

  if (!course.isPublished) {
    return null
  }

  return course
}
