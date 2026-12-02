import type { ICourseRepository } from "./interfaces/ICourseRepository";
import type { Course } from "./types/Course";

export class InMemoryCourseRepository implements ICourseRepository {
	private courses: Course[] = [];
	async create(name: string): Promise<Course> {
		const newCourse: Course = {
			id: crypto.randomUUID(),
			name,
			createdAt: new Date(),
			isPublished: true,
		};
		this.courses.push(newCourse);
		return newCourse;
	}
	// async update(course: Course): Promise<void> {
	//   throw new Error('Method not implemented.');
	// }
	async findById(id: string): Promise<Course | null> {
		return this.courses.find((course) => course.id === id) ?? null;
	}
	async findByName(name: string): Promise<Course | null> {
		return this.courses.find((course) => course.name === name) ?? null;
	}
	async findAll(): Promise<Course[]> {
		return this.courses;
	}
}
