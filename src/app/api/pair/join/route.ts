import { requireSession } from "@/utils/auth"
import { NextResponse } from "next/server";
import { redis } from "@/utils/auth";

export const POST = async (req: Request) => {
    const s = await requireSession();
    if (!s?.athleteID) return new NextResponse("pair: User is not authenticated", { status: 401 });

    const { code } = await req.json().catch(() => ({}));
    if (!code) {
        return new NextResponse("pair: Missing code", { status: 400 });
    }

    const rawRedisRes = await redis.get(code);
    if (!rawRedisRes) return new NextResponse("Invalid or expired invite", { status: 404 });

    const pair = JSON.parse(rawRedisRes);

    //* Temporarily removed to test with strava's 1 athlete rate limit
    // if (pair.creator_athlete_id === s.athleteID) {
    //     return new NextResponse("Creator cannot join their own invite", { status: 400 });
    // }

    if (pair.joiner_athlete_id && pair.joiner_athlete_id !== s.athleteID || pair.status === 'paired') {
        return new NextResponse("Invite already used", { status: 409 });
    }

    pair.joiner_athlete_id = s.athleteID;
    pair.status = 'paired';
    pair.completed_at = Date.now();
    pair.friend_key = s.friendKey;
    redis.set(code, JSON.stringify(pair));

    return NextResponse.json({ ok: true, pair });
}
