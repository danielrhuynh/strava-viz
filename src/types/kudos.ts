import * as z from "zod";
export const Kudos = z.array(
    z.object({
        firstname: z.string(),
        lastname: z.string(),
    })
);

export type Kudos = z.infer<typeof Kudos>;
