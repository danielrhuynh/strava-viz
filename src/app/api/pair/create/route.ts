import { requireSession } from "@/utils/auth"
import { NextResponse } from "next/server";
import { createHash, randomUUID } from "node:crypto";
import {redis} from '@/utils/auth'

export const POST = async () => {
    const s = await requireSession();
    console.log(s);
    if (!s?.athleteID) return new NextResponse("pair: User is not authenticated", { status: 401 });

    const hash = createHash('md5').update(randomUUID()).digest('hex');

    const redisPayload = {
        hash,
        created_at: Date.now(),
        creator_athlete_id: s.athleteID,
        joiner_athlete_id: null,
        status: "pending",
    }

    const raw = await redis.get(s.sessionID);
    if (!raw) throw new Error("session not found");
    const sessionObj = JSON.parse(raw);
    sessionObj.pair = { pair: hash };
    await redis.set(s.sessionID, JSON.stringify(sessionObj));

    // NX prevents hash collisions
    const confirmed = await redis.set(hash, JSON.stringify(redisPayload), "EX", 60 * 60 * 24, "NX");
    if (!confirmed) {
        if (!confirmed) return new NextResponse("pair: Failed to create pair code (retry)", { status: 500 });
    }
    return NextResponse.json({hash, url:`/pair/${hash}`})
}
