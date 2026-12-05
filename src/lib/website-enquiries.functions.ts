import { createClient } from "@supabase/supabase-js";
import { createServerFn } from "@tanstack/react-start";

import type { Database } from "@/integrations/supabase/types";
import { enquirySchema } from "@/lib/enquiry-schema";

export const submitWebsiteEnquiry = createServerFn({ method: "POST" })
  .inputValidator(enquirySchema)
  .handler(async ({ data }) => {
    const url = process.env["SUPABASE_URL"];
    const publishableKey = process.env["SUPABASE_PUBLISHABLE_KEY"];

    if (!url || !publishableKey) {
      throw new Error("The enquiry form is not available right now.");
    }

    const supabase = createClient<Database>(url, publishableKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (
            publishableKey.startsWith("sb_") &&
            headers.get("Authorization") === `Bearer ${publishableKey}`
          ) {
            headers.delete("Authorization");
          }
          headers.set("apikey", publishableKey);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { error } = await supabase.from("website_enquiries").insert(data);

    if (error) {
      console.error("AIM Tax Office enquiry could not be saved.", error.code);
      throw new Error(
        "We couldn't save your enquiry. Please call 97879 43444 or email AIM Tax Office.",
      );
    }

    return { success: true };
  });
