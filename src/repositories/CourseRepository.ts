import type { CreateCourseInput } from "@/createCourse";
import type { ICourseRepository } from "@/interfaces/ICourseRepository";
import type { Course } from "@/types/Course";
import { randomUUID } from "node:crypto";

export class CourseRepository implements ICourseRepository {
	async findById(courseId: string): Promise<Course | null> {
		return {
			id: randomUUID(),
			name: `Curso de Testes-${Math.random()}`,
			createdAt: new Date(),
			isPublished: true,
		};
	}
	async create(name: string): Promise<Course> {
		return {
			id: randomUUID(),
			name,
			createdAt: new Date(),
			isPublished: false,
		};
	}
	async findByName(courseName: string): Promise<Course | null> {
		return {
			id: randomUUID(),
			name: courseName,
			createdAt: new Date(),
			isPublished: false,
		};
	}
	// update() {
	//     return {}
	// }
	// remove() {
	//     return {}
	// }
}
