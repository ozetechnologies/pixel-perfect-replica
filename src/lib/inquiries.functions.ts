import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { inquirySchema } from "./inquiries";

/** Stores a project inquiry, then emails the project's owner about it. Public: anyone can submit. */
export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { name, email, company, projectType, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("project_inquiries").insert({
      id,
      name,
      email,
      company: company || null,
      project_type: projectType || null,
      message,
    });
    if (error) {
      console.error("project inquiry insert failed", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot: stored, not emailed
    const result = await notifyOwner(
      {
        subject: "New project inquiry from the OZE Technologies website",
        text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "-"}\nProject type: ${projectType || "-"}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `inquiry-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
