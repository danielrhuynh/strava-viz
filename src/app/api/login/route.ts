import "axios";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const GET = async () => {
    const cookieStore = await cookies();
    if (cookieStore.get("session")?.value) {
        console.log("login: existing session found");
        return NextResponse.redirect(
            new URL("/dashboard", process.env.APP_URL)
        );
    }
    const clientID = process.env.CLIENT_ID!;
    const redirectURL = `${process.env.APP_URL}/api/callback`;

    const url = new URL("https://www.strava.com/oauth/authorize");
    url.searchParams.set("client_id", clientID);
    url.searchParams.set("redirect_uri", redirectURL);
    url.searchParams.set("scope", "read,activity:read_all");
    url.searchParams.set("response_type", "code");

    const res = NextResponse.redirect(url);
    return res;
};
