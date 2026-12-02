// The course creation use case depends on this repository contract.

import type { Course } from "@/types/Course";


export interface ICourseRepository {
  create(name: string): Promise<Course>;
  findById(id: string): Promise<Course | null>;
  findByName(name: string): Promise<Course | null>;
  // findAll(): Promise<Course[]>;
  // delete(id: string): Promise<void>;
  // update(id: string, data: Partial<Course>): Promise<Course>;
}
