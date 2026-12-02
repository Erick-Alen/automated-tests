import { expect, it, describe } from "vitest";
import { CourseMapper } from "../src/CourseMapper";

describe("CourseMapper", () => {
	describe("toDomain", () => {
		it("should convert a CourseAPI to a CourseDomain", () => {
			const course = CourseMapper.toDomain({
				course: {
					name: "Fullstack course",
					tags: ["react", "node"],
				},
			});
			// Check only the fields that this mapping must supply.
			expect(course).toMatchObject({
				name: "Fullstack course",
				tags: ["react", "node"],
			});
		});

    it("should create empty array when tags are not provided a CourseDomain to a CourseAPI", () => {
      const course = CourseMapper.toDomain({
        course: {
          name: "Fullstack course",
        },
      });

      expect(course).toEqual({
        name: "Fullstack course",
        tags: [],
      });
    });
	});

	describe("toAPI", () => {
    it("should convert a CourseDomain to a CourseAPI", () => {
      const course = CourseMapper.toAPI({
        name: "Fullstack course",
        tags: ["react", "node"],
      });
      expect(course).toEqual({
        course: {
          name: "Fullstack course",
          tags: ["react", "node"],
        },
      });
    });
	});
});
