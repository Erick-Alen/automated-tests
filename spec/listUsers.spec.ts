import { listUsers } from "@/listUsers";
import axios from "axios";
import { expect, it, vi } from "vitest";

// Mock Axios so the tests run without network requests.

vi.mock("axios");

// vi.mock("axios", () => ({
// 	default: {
// 		get: vi.fn(),
// 	},
// }))

const getMock = vi.mocked(axios.get).mockResolvedValue({
	data: [
		{
			id: 1,
			name: "Leanne Graham",
			username: "Bret",
			email: "test@mail.com",
		},
	],
});

it("should call get request successfully", async () => {
	await listUsers();

	expect(getMock).toHaveBeenCalledOnce();
	expect(getMock).toHaveBeenCalledWith(
		"https://jsonplaceholder.typicode.com/users",
	);
});

it("should return users on success", async () => {
	const users = await listUsers();

	expect(users).toEqual([
		{
			id: 1,
			name: "Leanne Graham",
			username: "Bret",
			email: "test@mail.com",
		},
	]);
});
