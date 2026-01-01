import { cookies } from "next/headers";
import Redis from "ioredis";
import axios from "axios";

const redis = new Redis(process.env.REDIS_URL!)

export const requireSession = async () => {
    const cookieStore = await cookies()
    const sessionID = cookieStore.get("session")?.value;

    if (!sessionID) {
        console.log("auth: cannot get session from cookie");
        return null;
    }

    const rawRedis = await redis.get(sessionID);
    if (!rawRedis) {
        console.log("auth: cannot get session from redis");
        return null;
    }

    const sessionJSON = JSON.parse(rawRedis);
    const athleteID = sessionJSON.strava?.athlete_id;
    const accessToken = sessionJSON.strava?.access_token;


    const res = await axios.get("https://www.strava.com/api/v3/athlete", {
        headers: {
            Authorization: `Bearer ${accessToken}`,
        }
    });

    const friendKey = res.data.firstname + res.data.lastname[0];
    if (!friendKey) {
        return null;
    }

    return {sessionID, athleteID, sessionJSON, friendKey}
}

export {redis}
