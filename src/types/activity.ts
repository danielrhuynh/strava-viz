import { z } from "zod";

export const Map = z.object({
    id: z.string(),
    summary_polyline: z.string().nullable(),
    resource_state: z.number().int(),
});

export const Activity = z.object({
    name: z.string(),

    distance: z.number(),
    moving_time: z.number().int(),
    elapsed_time: z.number().int(),
    total_elevation_gain: z.number(),

    type: z.string(),
    sport_type: z.string(),
    workout_type: z.number().int().nullable(),

    id: z.number().int(),
    external_id: z.string().nullable().optional(),
    upload_id: z.number().int().nullable().optional(),

    start_date: z.string().datetime(),
    start_date_local: z.string().datetime(),
    timezone: z.string(),
    utc_offset: z.number(),

    start_latlng: z.union([
        z.tuple([z.number(), z.number()]),
        z.array(z.number()).length(0),
        z.null(),
    ]),
    end_latlng: z.union([
        z.tuple([z.number(), z.number()]),
        z.array(z.number()).length(0),
        z.null(),
    ]),

    location_city: z.string().nullable(),
    location_state: z.string().nullable(),
    location_country: z.string().nullable(),

    achievement_count: z.number().int(),
    kudos_count: z.number().int(),
    comment_count: z.number().int(),
    athlete_count: z.number().int(),
    photo_count: z.number().int(),

    map: Map,

    device_name: z.string().nullable().optional(),

    trainer: z.boolean(),
    commute: z.boolean(),
    manual: z.boolean(),
    private: z.boolean(),
    flagged: z.boolean(),

    gear_id: z.string().nullable().optional(),
    from_accepted_tag: z.boolean(),

    average_speed: z.number(),
    max_speed: z.number(),

    average_cadence: z.number().nullable().optional(),
    average_watts: z.number().nullable().optional(),
    weighted_average_watts: z.number().nullable().optional(),
    kilojoules: z.number().nullable().optional(),
    device_watts: z.boolean().nullable().optional(),

    has_heartrate: z.boolean(),
    average_heartrate: z.number().nullable().optional(),
    max_heartrate: z.number().nullable().optional(),

    max_watts: z.number().nullable().optional(),

    pr_count: z.number().int(),
    total_photo_count: z.number().int(),

    has_kudoed: z.boolean(),
    suffer_score: z.number().nullable().optional(),
});

export type StravaActivity = z.infer<typeof Activity>;
