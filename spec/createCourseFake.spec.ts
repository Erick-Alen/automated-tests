import { beforeEach, expect, it, vi } from "vitest";
import { makeCourseMock } from "./factories/MakeCourseMock";
import { type CreateCourseFn, makeCreateCourseFactory } from "@/createCourse";
import { InMemoryCourseRepository } from "@/InMemoryCourseRepository";
// Fake timer options:
// toFake?: FakeMethod[]; // specify methods to fake (ex: ["Date", "setTimeout"])
// toNotFake?: FakeMethod[]; // specify methods not to fake (ex: ["console", "setInterval"])
vi.useFakeTimers();

// Fix the system time for Date.now() and new Date().
vi.setSystemTime(new Date(2020, 0, 10, -3, 0, 0));

// const { findByNameMock, createMock } = vi.hoisted(() => ({
// 	findByNameMock: vi.fn(),
// 	createMock: vi.fn(),
// }));

// vi.mock("@/repositories/CourseRepository", () => ({
// 	CourseRepository: vi.fn(
// 		class {
// 			findByName = findByNameMock;
// 			create = createMock;
// 		},
// 	),
// }));

// findByNameMock.mockResolvedValue(null);
// createMock.mockResolvedValue(makeCourseMock());

let sut: CreateCourseFn;
beforeEach(() => {
	sut = makeCreateCourseFactory(new InMemoryCourseRepository());
});

it("should return the course object on success", async () => {
	const course = await sut({ name: makeCourseMock().name });
	expect(course).toEqual({
		id: expect.any(String),
		name: makeCourseMock().name,
		createdAt: expect.any(Date),
		isPublished: true,
	});
});

it("should throw if no name is provided", async () => {
	await expect(sut({ name: "" })).rejects.toThrow();
});

it("should throw if name is already in use", async () => {
	await sut({ name: "Curso de testes" });
	await expect(sut({ name: "Curso de testes" })).rejects.toThrow();
});
