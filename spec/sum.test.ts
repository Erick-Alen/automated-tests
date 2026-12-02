import { sum } from '@/sum';
import { it, expect, assert } from "vitest";

const isAD = process.env.NODE_ENV === "production";
const isDevelopment = !isAD;

// Test one expected behavior at a time.
it.skipIf(isAD)("should return sum of 2 numbers outside production", () => {
	// arrange
	const a = 1;
	const b = 2;
	// act
	const result = sum(a, b);
	// assert
	expect(result).toBe(a + b);
	assert.strictEqual(result, a + b);
});

// Test one expected behavior at a time.
it.runIf(isDevelopment)(
	"should return sum of 2 numbers (Outside Production)",
	() => {
		// arrange
		const a = 1;
		const b = 2;
		// act
		const result = sum(a, b);
		// assert
		expect(result).toBe(a + b);
		assert.strictEqual(result, a + b);
	},
);

// Test one expected behavior at a time.
it.skip("should return sum of 2 numbers (will be skipped)", () => {
	// arrange
	const a = 1;
	const b = 2;
	// act
	const result = sum(a, b);
	// assert
	expect(result).toBe(a + b);
	assert.strictEqual(result, a + b);
});

it("should return 0 if any passed number is NaN", () => {
	//arrange
	const a = 1;
	const b = NaN;
	//act
	const result = sum(a, b);
	//assert
	expect(result).toBe(0);
});
