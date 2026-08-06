import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const submitPhoneRequest = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        name: z.string().min(1).max(100),
        email: z.string().email().max(255),
        reason: z.string().max(1000).optional(),
      })
      .parse(data)
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { error } = await supabaseAdmin.from("phone_requests").insert({
      name: data.name,
      email: data.email,
      reason: data.reason || null,
    });

    if (error) {
      console.error("Phone request insert error:", error);
      throw new Error("Failed to submit request. Please try again later.");
    }

    return { success: true };
  });
