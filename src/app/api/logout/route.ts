import { redis } from "@/utils/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const GET = async () => {
    const cookieStore = await cookies();
    const sessionID = cookieStore.get("session")?.value;

    if (sessionID) {
        await redis.del(sessionID);
        await redis.del(`kudos:${sessionID}`);
    }

    cookieStore.delete("session");

    return NextResponse.redirect(new URL("/", process.env.APP_URL));
};
