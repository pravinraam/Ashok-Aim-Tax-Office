import { describe, expect, it } from "vitest";

import { enquirySchema, enquiryServices } from "@/lib/enquiry-schema";

const validEnquiry = {
  full_name: "Ashok E",
  phone: "9787943444",
  email: "aimtaxoffice@gmail.com",
  service_required: "GST Registration",
  message: "Please help me with GST registration.",
};

describe("AIM Tax Office enquiry validation", () => {
  it("accepts the office's supplied contact details and a valid enquiry", () => {
    expect(enquirySchema.safeParse(validEnquiry).success).toBe(true);
  });

  it("offers only the eight services listed for AIM Tax Office", () => {
    expect(enquiryServices).toEqual([
      "Income Tax Filing",
      "GST Registration",
      "GST Monthly Filing",
      "GST Refund",
      "Project Reports",
      "Firm Registration",
      "Projected & Estimated Financial Statements",
      "Bookkeeping",
    ]);
    expect(enquirySchema.safeParse({ ...validEnquiry, service_required: "Payroll" }).success).toBe(
      false,
    );
  });

  it("rejects malformed email addresses", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects phone numbers without enough digits", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, phone: "12-AB" }).success).toBe(false);
  });

  it("requires a name and a non-empty message", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, full_name: " " }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...validEnquiry, message: " " }).success).toBe(false);
  });
});
