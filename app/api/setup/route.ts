import { prisma } from "@/lib/db";
import { hashPassword } from "better-auth/crypto";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const adminEmail = process.env.ADMIN_EMAIL!;
        const adminPass = await hashPassword(process.env.ADMIN_PASSWORD!);

        const user = await prisma.user.upsert({
            where: { email: adminEmail },
            update: { role: "Admin" },
            create: {
                email: adminEmail,
                name: "System Admin",
                role: "Admin",
                emailVerified: true,
            },
        });

        await prisma.account.upsert({
            where: { id: adminEmail + "_key" }, 
            update: { password: adminPass },
            create: {
                id: adminEmail + "_key",
                userId: user.id,
                accountId: user.id,
                providerId: "credential", 
                password: adminPass,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        });

        return NextResponse.json({ message: "Admin is ready!" });
    } catch (error) {
        return NextResponse.json({ error: "Check your .env variables" }, { status: 500 });
    }
}