# AGENTS.md

Guidelines and conventions for TypeScript, Vitest, and unit testing in this repository.

## TypeScript & Node Types

- **Node.js globals (`process`, etc.):** Keep `"node"` in `compilerOptions.types` in `tsconfig.json` (e.g., `"types": ["node"]`). Setting `"types": []` disables automatic inclusion of `@types/node`.
- **Fetch `Request` in tests:** Construct real `new Request("http://localhost/...")` instances rather than casting partial plain objects `as Request`.

## Vitest & Path Aliases (`vitest.config.mts`)

- **ESM config file:** Keep the `.mts` extension (`vitest.config.mts`) when `package.json` does not set `"type": "module"`, so Node/Vite's native config loader recognizes `import`/`export default` syntax.
- **Alias format:** In `resolve.alias`, use prefix keys **without** trailing `/*` (e.g., `"@": path.resolve(import.meta.dirname, "src")`). Trailing `/*` belongs only in `tsconfig.json` `paths`.
- **Keep the `/` in `@/`:** Avoid bare `@*` aliases (like `@sum`), which can collide with scoped npm packages (`@types/*`, `@vitest/*`, etc.).

## Vitest 5 Mocking & Test Isolation

- **`clearMocks` default in Vitest 5:** Vitest 5 clears mock call history (`mock.calls`) automatically between `it(...)` blocks, but it does **not** reset mock implementations or return values (`mockResolvedValue`, `mockImplementation`).
- **Isolating return values between tests:**
  - Use `mockResolvedValueOnce(...)` / `mockReturnValueOnce(...)` when overriding a mock for a single test.
  - Use `beforeEach(...)` to restore default mock values when multiple tests mutate the same mock. (`beforeAll`/`afterAll` run only once per file and do not isolate individual tests.)

## `vi.mock` Hoisting & Constructors

- **`vi.hoisted` runs before imports:** Both `vi.mock` and `vi.hoisted` are hoisted above `import` statements. Only create bare `vi.fn()` stubs inside `vi.hoisted(...)` and configure `.mockResolvedValue(...)` (especially with imported helpers like `makeCourseMock()`) afterward in module scope or `beforeEach`.
- **Mocking classes instantiated with `new`:** Never use an arrow function in `mockImplementation(() => ...)` for a class constructor, because arrow functions cannot be called with `new`. Use `vi.fn(class { ... })` or `mockImplementation(function () { return { ... }; })`.
- **Lazy vs. eager evaluation in `vi.mock`:** References inside a `class` or function body in a `vi.mock` factory are evaluated lazily when instantiated/called. Direct object properties returned by a `vi.mock` factory are evaluated immediately at hoist time and require `vi.hoisted`.

## Automocking vs. Manual `vi.mock` Factories

- **Automock (`vi.mock('axios')`):** Best when a module is safe to import in tests and you want all exports/methods stubbed automatically with minimal boilerplate.
- **Manual factory (`vi.mock('axios', () => ({ default: { get: vi.fn() } }))`):** Best when importing the real module triggers side effects (database connections, missing env vars) or when you need custom behavior (e.g., `axios.create()` returning a mocked client). Wrap default exports under `default`.
- **Unit test boundary isolation:** Mock external I/O boundaries (such as Prisma for backend DB queries or Axios for frontend/backend HTTP requests) so unit tests stay fast, deterministic, and focused on application logic.

## Type-Safe Interface Mocking (`vitest-mock-extended`)

- **Use `mock<T>()` for interfaces and class contracts:** When testing factories or services that depend on an interface (e.g., `ICourseRepository`), use `mock<ICourseRepository>()` from `vitest-mock-extended` instead of manually stubbing unused methods with `vi.fn()`.
- **Maintainability:** `mock<T>()` automatically provides typed `vi.fn()` stubs for every method on `T` and stays in sync when new methods are added to the interface, without breaking unrelated tests.
- **Example:**
  ```typescript
  import { mock } from "vitest-mock-extended";
  import type { ICourseRepository } from "@/interfaces/ICourseRepository";

  const courseRepoMock = mock<ICourseRepository>();
  courseRepoMock.create.mockResolvedValue(makeCourseMock());
  ```

## Test Patterns

### SUT (System Under Test)

always instantiate the SUT inside the `it` block, right before the `expect` call.
example: CourseMapper, getCourseId, CourseRepository will all be turned into sut variables

Example on AWS testing

```typescript
const ses = new SESClient({});
const sqs = new SQSClient({});
const s3 = new S3Client({});
const sut = new CourseEventToCsvToS3Handler({ ses, sqs, s3 });
```
### AAA: Arrange, Act, Assert

Arrange: Normally upper part of test, makign necessary configs for test to run
Act: Instantiating all setup (Mocks, etc) + SUT and calling the methods to be tested
spyOn, mockReturnedValues, mockResolvedValue, mockRejectedValue, mockClear
Assert: Asserting the result of the method call


#### example
```typescript
vi.mock("axios");

it("should return a list of courses", async () => {
  // Arrange
  const courses = [
    {
      id: 1,
      name: "Course 1",
      description: "Description 1",
    },
    {
      id: 2,
      name: "Course 2",
      description: "Description 2",
    },
  ];
  const mockAxios = axios as jest.Mocked<typeof axios>;
  mockAxios.get.mockResolvedValue({ data: courses });

  // Act
  const result = await getCourses();

  // Assert
  expect(result).toEqual(courses);
});
```


## File Naming Conventions

- **Test files must end with `.spec.ts`**:
  - Example: `src/createCourse.ts` → `spec/createCourse.spec.ts`
- **Factory files must end with `.factory.ts`**:
  - Example: `spec/factories/makeCourseMock.ts`


Mocks: emulate data returns without accessing the database layer or file system
Fakes: Simplified and functional implementation of production code
Spies: Verify a method on a real object was called correctly
Stubs: canned/predefined response to external calls
(Spy + Stub  = Mock)
