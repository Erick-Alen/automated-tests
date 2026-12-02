import { getCourseById } from '@/getCourseById';
import { CourseRepository } from '@/repositories/CourseRepository';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { makeCourseMock } from './factories/MakeCourseMock';

vi.useFakeTimers()

const courseMock = makeCourseMock()

const coursesMock = [
  { ...courseMock, id: '123' },
  { ...courseMock, id: '1234' },
  { ...courseMock, id: '12345' },
]

// test hooks
// beforeAll(() => {
//   vi.clearAllMocks();
// })
// beforeEach(()=> {

// })
// afterEach(() => {

// })

// afterAll(()=> {

// })

describe('Get course by id test', async () => {

  const findByIdMock = vi.spyOn(CourseRepository.prototype, 'findById').mockResolvedValue(courseMock);

  it('should return success when the course exists', async () => {
    const course = await getCourseById("1234");
    expect(course).toEqual(courseMock);
  })

  it('should call findById with the correct id', async () => {
    await getCourseById("1234");
    expect(findByIdMock).toHaveBeenCalledOnce();
    expect(findByIdMock).toHaveBeenCalledWith("1234");
  })

  it('should throw an error if the courseId is invalid', async () => {
    await expect(getCourseById("")).rejects.toThrow(new Error('Invalid course id'));
  })

  it('should return null if course is not published', async () => {
    findByIdMock.mockResolvedValueOnce(makeCourseMock({ isPublished: false }))
    const course = await getCourseById("123");
    expect(course?.isPublished).toBeFalsy();
  })

  it('should throw if the course was not found', async () => {
    // Make findById resolve to null for this call.
    findByIdMock.mockResolvedValueOnce(null)
    // Use mockResolvedValue for async results and mockReturnValue for direct values.

    const coursePromise = getCourseById("1234");

    await expect(coursePromise).rejects.toThrow("Course not found");
  })
})
