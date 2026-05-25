import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { subscribers } from "../../db/schema.js";
import { eq } from "drizzle-orm";

export default async (req: Request) => {
  if (req.method !== "POST") {
    return Response.json({ success: false, message: "Method not allowed" }, { status: 405 });
  }

  const body = await req.json() as Record<string, string>;
  const { email } = body;

  if (!email || !email.includes("@")) {
    return Response.json({ success: false, message: "Invalid email address provided." }, { status: 400 });
  }

  const existing = await db.select().from(subscribers).where(eq(subscribers.email, email.toLowerCase()));
  if (existing.length > 0) {
    return Response.json({ success: true, message: "Email address is already on our exclusives newsletter list." });
  }

  await db.insert(subscribers).values({ email: email.toLowerCase() });
  console.log(`[Database] Subscribed: ${email}`);

  return Response.json(
    { success: true, message: "Thank you for subscribing to Aura Grand exclusives!" },
    { status: 201 }
  );
};

export const config: Config = {
  path: "/api/newsletter",
};
