import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true 
    },
    user: {
        additionalFields: {
            role: {
                type: "string",
                defaultValue: "User", 
                required: true,
            }
        }
    },
    databaseHooks: {
        user: {
            create: {
                before: async (user) => {
                    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
                    const MANAGER_EMAIL = process.env.MANAGER_EMAIL;

                    let assignedRole = "User";

                    if (user.email === ADMIN_EMAIL) {
                        assignedRole = "Admin";
                    } else if (user.email === MANAGER_EMAIL) {
                        assignedRole = "Manager";
                    }

                    return {
                        data: {
                            ...user,
                            role: assignedRole,
                        },
                    };
                },
            },
        },
    },
});