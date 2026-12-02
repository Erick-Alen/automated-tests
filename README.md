# Automated Tests

A TypeScript and Vitest 5 reference project for unit tests, test doubles, module mocking, and dependency injection. The course examples show how the same use case can run with a typed mock or an in-memory repository.

## Contents

- [Project structure](#project-structure)
- [Test patterns](#test-patterns)
- [Testing techniques](#testing-techniques)
- [Test doubles](#test-doubles)
- [Module mocking](#module-mocking)
- [Dependency injection and the factory pattern](#dependency-injection-and-the-factory-pattern)
- [Run the tests](#run-the-tests)

## Project structure

The project uses TypeScript, Vitest 5 with V8 coverage, `vitest-mock-extended` for typed mocks, Axios for HTTP, and `node:crypto` for UUIDs. See the [Vitest configuration](vitest.config.mts).

To list the source and test files, run `find src spec -type f | sort`.

```text
src/
├── CourseMapper.ts
├── InMemoryCourseRepository.ts
├── createCourse.ts
├── getCourseById.ts
├── listUsers.ts
├── sum.ts
├── validateCoursePrice.ts
├── validateEmail.ts
├── interfaces/
│   └── ICourseRepository.ts
├── repositories/
│   └── CourseRepository.ts
├── routes/
│   └── health.ts
└── types/
    └── Course.ts

spec/
├── CourseMapper.spec.ts
├── CourseRepository.spec.ts
├── createCourseFake.spec.ts
├── createCourseMock.spec.ts
├── getCourseById.spec.ts
├── listUsers.spec.ts
├── sum.test.ts
├── validateCoursePrice.spec.ts
├── validateEmail.spec.ts
├── factories/
│   └── MakeCourseMock.ts
└── routes/
    └── health.spec.ts
```

## Test patterns

[The sum tests](spec/sum.test.ts) illustrate Arrange, Act, Assert (AAA). Arrange sets up the inputs, Act calls `sum`, and Assert checks the result. [The course creation tests](spec/createCourseMock.spec.ts) apply the same pattern with an injected repository and an assertion on its `create` call.

The system under test (SUT) is the function or instance whose behavior the test checks. `beforeEach` creates a fresh `CourseRepository` in [the repository tests](spec/CourseRepository.spec.ts). In the [mock](spec/createCourseMock.spec.ts) and [fake](spec/createCourseFake.spec.ts) tests, it builds a fresh `CreateCourseFn` through `makeCreateCourseFactory`.

## Testing techniques

| Technique | Example |
| --- | --- |
| Pure functions and conditional execution | `toBe` and `assert.strictEqual` check sums. Both `it.skipIf` and `it.runIf` demonstrate conditions based on `NODE_ENV`. A separate `it.skip` demonstrates an unconditional skip. [Sum tests](spec/sum.test.ts) |
| Synchronous errors | Pass a callback to `expect` so `toThrow` can catch the price validation error. [Price tests](spec/validateCoursePrice.spec.ts) |
| Parameterized tests | `it.each` runs the same assertion for each valid or invalid email sample. [Email tests](spec/validateEmail.spec.ts) |
| Equality matchers | `toBe` compares primitive values or object identity. `toEqual` compares values recursively. `toMatchObject` checks a subset of properties. [Mapper tests](spec/CourseMapper.spec.ts) |
| Dynamic fields | `expect.any(String)` and `expect.any(Date)` match generated IDs and timestamps by type. [Fake repository tests](spec/createCourseFake.spec.ts) |
| Promise rejections | Await `expect(promise).rejects.toThrow(...)` to check the rejection. [Course lookup tests](spec/getCourseById.spec.ts) |
| Fake timers | `vi.useFakeTimers()` and `vi.setSystemTime(...)` fix the clock for `new Date()` and `Date.now()`. [Repository tests](spec/CourseRepository.spec.ts) |
| Route handlers | Pass a real `Request` directly to the health handler, then check status 200 and message `OK`. The test runs without starting an HTTP server. [Health tests](spec/routes/health.spec.ts) |

## Test doubles

| Double | Role | Example |
| --- | --- | --- |
| Stub | Supplies a canned response. | `findByIdMock.mockResolvedValueOnce(null)` in the [course lookup tests](spec/getCourseById.spec.ts). |
| Spy | Records calls to an existing method. | `vi.spyOn(CourseRepository.prototype, "findById")` in the [course lookup tests](spec/getCourseById.spec.ts). |
| Mock | Supplies a response and lets the test verify the interaction. | `mock<ICourseRepository>()` supplies typed methods such as `findByName` and lets the test check how many times `create` ran. [Typed mock tests](spec/createCourseMock.spec.ts) |
| Fake | Implements the contract with a simpler working implementation. | `InMemoryCourseRepository` stores courses in memory and lets the test reproduce duplicate names. [Fake repository tests](spec/createCourseFake.spec.ts) |

The [`makeCourseMock` data factory](spec/factories/MakeCourseMock.ts) builds a `Course` fixture and accepts `Partial<Course>` overrides. A stub can return the resulting fixture.

## Module mocking

- **Automock and manual factory.** `vi.mock("axios")` automocks Axios. The commented factory in the same test supplies a default export containing a stubbed `get`. [Axios tests](spec/listUsers.spec.ts)
- **Partial mock.** `vi.importActual("node:crypto")` loads the real exports. The mock spreads those exports and replaces `randomUUID` with a stub. [Repository tests](spec/CourseRepository.spec.ts)
- **Hoisting.** Vitest hoists `vi.mock` before imports. `vi.hoisted` prepares the fixed UUID before the module mock factory uses it. [Repository tests](spec/CourseRepository.spec.ts)
- **Isolation.** Vitest 5 enables `clearMocks` by default. Clearing the call history preserves stub implementations. Use `mockResolvedValueOnce` to override a single call or reset the default in `beforeEach`. [Course lookup tests](spec/getCourseById.spec.ts)

## Dependency injection and the factory pattern

The commented version of [`createCourse.ts`](src/createCourse.ts) constructs its own `CourseRepository`. Tests that need a different repository behavior must intercept the module or the repository methods.

The active implementation takes an [`ICourseRepository`](src/interfaces/ICourseRepository.ts) as a parameter to `makeCreateCourseFactory`. The caller chooses the dependency, which is an inversion of control in the spirit of the Hollywood Principle (*Don't call us, we'll call you*). The use case calls methods on its direct collaborator, which illustrates the Law of Demeter.

The factory returns a `createCourse` function that closes over the repository. `CreateCourseFn` derives its signature from `ReturnType<typeof makeCreateCourseFactory>`. The function rejects blank names, checks duplicates with `findByName`, and calls `create` for an available name.

```mermaid
flowchart LR
    Concrete["CourseRepository"] --> Contract["ICourseRepository"]
    Mock["Typed repository mock"] --> Contract
    Fake["InMemoryCourseRepository"] --> Contract
    Contract --> Factory["makeCreateCourseFactory"]
    Factory --> UseCase["createCourse"]
```

The concrete [`CourseRepository`](src/repositories/CourseRepository.ts) satisfies the interface and returns simulated data. Its current `findByName` always returns a course, so passing it to the factory triggers duplicate detection for every nonblank name. The [typed mock](spec/createCourseMock.spec.ts) controls the lookup response. The [fake](spec/createCourseFake.spec.ts) uses stored courses to determine whether a name already exists.

## Run the tests

```bash
pnpm install

# Watch for changes.
pnpm test

# Run the full suite once.
npx vitest run

# Run once and generate coverage.
npx vitest run --coverage
```
