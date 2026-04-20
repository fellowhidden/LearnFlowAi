import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Webhook } from "svix";

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headersList = request.headers;

    // Verify webhook signature if secret is set
    const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;

    if (webhookSecret) {
      const svixId = headersList.get("svix-id") || "";
      const svixTimestamp = headersList.get("svix-timestamp") || "";
      const svixSignature = headersList.get("svix-signature") || "";

      const wh = new Webhook(webhookSecret);
      try {
        wh.verify(body, {
          "svix-id": svixId,
          "svix-timestamp": svixTimestamp,
          "svix-signature": svixSignature,
        });
      } catch {
        return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
      }
    }

    const payload = JSON.parse(body);
    const eventType = payload.type;

    if (eventType === "user.created" || eventType === "user.updated") {
      const { id, email_addresses, first_name, last_name, image_url } = payload.data;

      const email = email_addresses?.[0]?.email_address || "";
      const name = [first_name, last_name].filter(Boolean).join(" ") || "Learner";

      await prisma.user.upsert({
        where: { clerkId: id },
        update: {
          email,
          name,
          avatarUrl: image_url,
        },
        create: {
          clerkId: id,
          email,
          name,
          avatarUrl: image_url,
        },
      });
    }

    if (eventType === "user.deleted") {
      const { id } = payload.data;
      try {
        await prisma.user.delete({ where: { clerkId: id } });
      } catch {
        // User might not exist in DB
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook error" }, { status: 500 });
  }
}
