import type { ICourseRepository } from "./interfaces/ICourseRepository";

export type CreateCourseInput = {
	name: string;
};

export type CreateCourseOutput = {
	id: string;
	name: string;
	createdAt: Date;
};

export function makeCreateCourseFactory(courseRepository: ICourseRepository) {
	return async function createCourse({
		name,
	}: CreateCourseInput): Promise<CreateCourseOutput> {
		if (!name.trim()) {
			throw new Error("Name is required");
		}

		const nameAlreadyInUse = await courseRepository.findByName(name);

		if (nameAlreadyInUse) {
			throw new Error("Course name already in use.");
		}

		// const exists = await courseRepository.findById()
		// if (exists) {
		//   throw new Error('Course already exists')
		// }
		return courseRepository.create(name);
	};
}
export type CreateCourseFn = ReturnType<typeof makeCreateCourseFactory>;

// export async function createCourse({
// 	name,
// }: CreateCourseInput): Promise<CreateCourseOutput> {
// 	//This version constructs its own repository.

// 	if (!name.trim()) {
// 		throw new Error("Name is required");
// 	}
// 	const courseRepository = new CourseRepository();

// 	const nameAlreadyInUse = await courseRepository.findByName(name);

// 	if (nameAlreadyInUse) {
// 		throw new Error("Course name already in use.");
// 	}

// 	// const exists = await courseRepository.findById()
// 	// if (exists) {
// 	//   throw new Error('Course already exists')
// 	// }
// 	return courseRepository.create({
// 		name,
// 	});
// }
