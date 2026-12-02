import z from "zod";

const schema = z.email();

export const validateEmail = (email: string) => {
	return schema.safeParse(email).success;
};
