
import { db } from "@/drizzle";
import { cadTable, NewCad } from "../drizzle/schema";

export async function insertCad(Cad: NewCad) {
    const result = db.insert(cadTable).values(Cad);
    return result;
}