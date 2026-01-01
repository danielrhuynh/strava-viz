import { Session } from "@/types/session";
import { redis } from "./auth";
import { redirect } from "next/navigation";
import { Pair } from "@/types/pair";

export const getFriendKey = async (
    sessionID: string
): Promise<string | undefined> => {
    const sessionRaw = await redis.get(sessionID);

    if (!sessionRaw) {
        redirect("/api/logout");
    }

    const session = Session.parse(JSON.parse(sessionRaw));

    if (!session.pair) {
        console.log("get-friend-key: Session is not paired");
        return;
    }

    const pairRaw = await redis.get(session.pair.pair);
    if (!pairRaw) {
        console.log("get-friend-key: Session is not paired");
        return;
    }

    const pair = Pair.parse(JSON.parse(pairRaw));
    if (!pair.completed_at) {
        console.log("get-friend-key: Session is not paired");
        return;
    }
    return pair.friend_key;
};
