import * as z from "zod";
import { Activity } from "./activity";

export const Activities = z.array(Activity);
export type Activities = z.infer<typeof Activities>;
