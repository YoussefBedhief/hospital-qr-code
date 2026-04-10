import { db } from "@/db";
import { administrativeForm } from "@/db/schema";

export async function POST(req: Request) {
  const body = await req.json();

  const id = crypto.randomUUID();

  await db.insert(administrativeForm).values({
    id,
    ...body,
  });

  return Response.json({ id });
}
