import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true // Allows users to sign up with email/password
    },
    // This is the most important part for ABAC!
    user: {
        additionalFields: {
            role: {
                type: "string",
                defaultValue: "User", // Everyone starts as a User
                required: true,
            }
        }
    }
});