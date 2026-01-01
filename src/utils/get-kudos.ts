import { cookies } from "next/headers";
import { redis } from "./auth";
import { Session } from "@/types/session";
import { redirect } from "next/navigation";
import axios, { AxiosError } from "axios";
import { Activities } from "@/types/activities";
import { Kudos } from "@/types/kudos";

export const getKudos = async () => {
    const cookieStore = await cookies();
    const sessionID = cookieStore.get("session")?.value;
    if (!sessionID) {
        redirect("/api/login");
    }

    const cached = await redis.get(`kudos:${sessionID}`);

    if (cached) {
        const parsed = JSON.parse(cached) as {
            counts: Record<string, number>;
        };
        const kudosMap = new Map(Object.entries(parsed.counts));
        return kudosMap;
    }

    const rawSessionRes = await redis.get(sessionID);
    if (!rawSessionRes) {
        console.log(`get-kudos: no session with ${sessionID} in redis`);
        redirect("/api/logout");
    }

    console.log(JSON.parse(rawSessionRes));

    const session = Session.parse(JSON.parse(rawSessionRes));

    const DAYS = 30;
    const after = Math.floor((Date.now() - DAYS * 24 * 60 * 60 * 1000) / 1000);

    const res = await axios
        .get("https://www.strava.com/api/v3/athlete/activities", {
            headers: {
                Authorization: `Bearer ${session.strava.access_token}`,
            },
            params: {
                after: after,
                per_page: 100, // So I don't need to deal with pagination
            },
        })
        .catch((error: AxiosError) => {
            if (error.status === 401) {
                console.log("get-kudos: Session Expired or invalid token");
                redis.del(sessionID);
                redirect("/api/login");
            }
            if (error.status === 429) {
                console.log(
                    "get-kudos: Rate limit hit, please wait 15 minutes before retrying."
                );
                return null;
            }
        });

    if (!res) {
        return;
    }

    const activities = Activities.parse(res.data);

    const kudoers = new Map<string, number>();
    for (let i = 0; i < activities.length; i++) {
        const activityID = activities[i].id;
        try {
            const stravaKudosRes = await axios.get(
                `https://www.strava.com/api/v3/activities/${activityID}/kudos`,
                {
                    headers: {
                        Authorization: `Bearer ${session.strava.access_token}`,
                    },
                }
            );
            const kudosRes = Kudos.parse(stravaKudosRes.data);
            for (let j = 0; j < kudosRes.length; j++) {
                const key = (
                    kudosRes[j].firstname + kudosRes[j].lastname
                ).replace(".", "");
                if (kudoers.has(key)) {
                    kudoers.set(key, kudoers.get(key)! + 1);
                } else {
                    kudoers.set(key, 1);
                }
            }
        } catch (error) {
            if (error instanceof AxiosError) {
                if (error.status === 401) {
                    console.log("get-kudos: Session Expired or invalid token");
                    await redis.del(sessionID);
                    redirect("/api/login");
                }
                if (error.status === 429) {
                    console.log(
                        "get-kudos: Rate limit hit, please wait 15 minutes before retrying."
                    );
                    return null;
                }
            }
            console.log(
                `get-kudos: Failed to get kudos from activity ${activityID}`
            );
            return;
        }
    }

    const kudosObj = Object.fromEntries(kudoers);
    await redis.set(
        `kudos:${sessionID}`,
        JSON.stringify({ after, counts: kudosObj }),
        "EX",
        60 * 60
    );
    return kudoers;
};
