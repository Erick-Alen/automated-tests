export async function health(_req: Request) {
	return {
		status: 200,
		message: "OK",
	};
}
