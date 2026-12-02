import { CourseRepository } from "@/repositories/CourseRepository";
import { beforeEach, describe, expect, it, vi } from "vitest";

const UUID = vi.hoisted(() => "random-u-u-i-d");

vi.useFakeTimers();
vi.setSystemTime(new Date(2020, 0, 10, -3, 0, 0));

vi.mock("node:crypto", async () => {
	const crypto =
		await vi.importActual<typeof import("node:crypto")>("node:crypto");
	return {
    ...crypto,
		randomUUID: vi.fn().mockReturnValue(UUID),
	};
});

describe("findById", () => {
	// Create a fresh repository for each test.
	let sut: CourseRepository;
	beforeEach(() => {
		sut = new CourseRepository();
	});
	// The module factory above configures the UUID stub.
	// beforeAll(()=> {
	//   vi.mocked(randomUUID).mockReturnValue(UUID);
	// })
	it("should return course on success", async () => {
		const courseId = 1;

		vi.spyOn(Math, "random").mockReturnValue(courseId);

		const course = await sut.findById(UUID);

		expect(course).toEqual({
			id: UUID,
			name: `Curso de Testes-${courseId}`,
			createdAt: new Date(),
			isPublished: true,
		});
	});
});
