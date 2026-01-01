import axios from 'axios';
import crypto from 'node:crypto'
import Redis from 'ioredis';
import { NextResponse } from "next/server";

const redis = new Redis(process.env.REDIS_URL!);

export const GET = async (req: Request) => {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code");

    if (!code) {
        return new NextResponse("Missing ?code= in callback", { status: 400 });
    }

    let tokenJSON;
    try {
        const token = await axios.post("https://www.strava.com/oauth/token", {
            client_id: process.env.CLIENT_ID,
            client_secret: process.env.CLIENT_SECRET,
            code,
            grant_type: 'authorization_code'
        })
        tokenJSON = token.data;
    } catch (e: any) {
        console.log("callback: failed to exchange code for token");
        console.log("token exchange failed:", e?.response?.status, e?.response?.data);
        return new NextResponse("callback: failed to exchange code for token", {status: 400});
    }


    const sessionID = crypto.randomUUID();

    await redis.set(sessionID,
        JSON.stringify({
            strava: {
                access_token: tokenJSON.access_token,
                refresh_token: tokenJSON.refresh_token,
                expires_at: tokenJSON.expires_at,
                athlete_id: tokenJSON.athlete?.id,
            },
            created_at: Date.now(),
        }),
        "EX",
        60 * 60 * 24 * 1
    );

    const res = NextResponse.redirect(new URL('/dashboard', process.env.APP_URL));
    res.cookies.set("session", sessionID, {
        sameSite: "lax",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
    });

    return res;
}


