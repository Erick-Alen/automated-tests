import { beforeEach, expect, it, vi } from "vitest";
import { makeCourseMock } from "./factories/MakeCourseMock";
import { type CreateCourseFn, makeCreateCourseFactory } from "@/createCourse";
import { mock } from "vitest-mock-extended";
import type { ICourseRepository } from "@/interfaces/ICourseRepository";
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

const courseRepoMock = mock<ICourseRepository>();

courseRepoMock.create.mockResolvedValue(makeCourseMock());

let sut: CreateCourseFn;
beforeEach(() => {
	sut = makeCreateCourseFactory(courseRepoMock);
});

it("should return the course object on success", async () => {
	courseRepoMock.findByName.mockResolvedValueOnce(null);
	const course = await sut({ name: "Curso de testes" });
	expect(course).toEqual(makeCourseMock());
});

it("should throw if no name is provided", async () => {
	await expect(sut({ name: "" })).rejects.toThrow();
});

it("should throw if name is already in use", async () => {
	courseRepoMock.findByName.mockResolvedValueOnce(makeCourseMock());
	await expect(sut({ name: "Curso de testes" })).rejects.toThrow();
});

it("should call CourseRepository.create correctly", async () => {
	// Verify the call to the repository.
	await sut({ name: "Curso de testes" });

	expect(courseRepoMock.create).toHaveBeenCalledTimes(1);
});
