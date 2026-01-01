import * as z from "zod";

export const Session = z.object({
    strava: z.object({
        access_token: z.string(),
        refresh_token: z.string(),
        expires_at: z.int(),
        athlete_id: z.int(),
    }),
    created_at: z.int(),
    pair: z
        .object({
            pair: z.string(),
        })
        .optional(),
});

export type Session = z.infer<typeof Session>;
