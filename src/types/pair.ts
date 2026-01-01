import * as z from "zod";

export const Pair = z.object({
    hash: z.string(),
    created_at: z.int(),
    creator_athlete_id: z.int(),
    joiner_athlete_id: z.int().nullable(),
    status: z.string(),
    completed_at: z.int().optional(),
    friend_key: z.string().optional(),
});

export type Pair = z.infer<typeof Pair>;
