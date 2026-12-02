import { health } from "@/routes/health";
import { describe, expect, it } from "vitest";

describe("Health Routes", () => {
	it("Should return status code 200", async () => {
		const request = new Request("http://localhost/health");
		const response = await health(request);

    expect(response.status).toBe(200)
    expect(response.message).toBe('OK')
	});
});
