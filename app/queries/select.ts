import { db } from "@/drizzle";
import { cadTable } from "../drizzle/schema"

export async function selectCad() {
    const result = db.select().from(cadTable);
    return result;
}