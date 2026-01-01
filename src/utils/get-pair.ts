import { Pair } from "@/types/pair";
import { redis } from "./auth";

export const getPair = async (sessionID: string): Promise<Pair | undefined> => {
    const rawRedisSessionRes = await redis.get(sessionID);
    if (!rawRedisSessionRes) return;

    const redisSessionRes = JSON.parse(rawRedisSessionRes);
    const pairID = redisSessionRes.pair.pair;

    const rawRedisPairRes = await redis.get(pairID);
    if (!rawRedisPairRes) return;

    const redisPairRes = Pair.parse(rawRedisPairRes);
    return redisPairRes;
};
