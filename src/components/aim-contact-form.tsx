import { useState, type FormEvent } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { enquirySchema, enquiryServices } from "@/lib/enquiry-schema";
import { submitWebsiteEnquiry } from "@/lib/website-enquiries.functions";

const initialValues = {
  full_name: "",
  phone: "",
  email: "",
  message: "",
};

type SubmissionStatus = "idle" | "pending" | "success" | "error";

export function AimContactForm({
  serviceRequired,
  onServiceChange,
}: {
  serviceRequired: string;
  onServiceChange: (value: string) => void;
}) {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const submitEnquiry = useServerFn(submitWebsiteEnquiry);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = enquirySchema.safeParse({ ...values, service_required: serviceRequired });

    if (!parsed.success) {
      setStatus("error");
      setStatusMessage(
        parsed.error.issues[0]?.message ?? "Please check your details and try again.",
      );
      return;
    }

    setStatus("pending");
    setStatusMessage("");

    try {
      await submitEnquiry({ data: parsed.data });
      setValues(initialValues);
      onServiceChange("");
      setStatus("success");
      setStatusMessage(
        "Thank you. Your enquiry has been received. For immediate help, call 97879 43444.",
      );
    } catch {
      setStatus("error");
      setStatusMessage(
        "We couldn't save your enquiry. Please call 97879 43444 or email AIM Tax Office.",
      );
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="full-name" className="text-sm font-semibold text-foreground">
            Full name
          </label>
          <Input
            id="full-name"
            autoComplete="name"
            maxLength={100}
            placeholder="Your name"
            value={values.full_name}
            onChange={(event) =>
              setValues((current) => ({ ...current, full_name: event.currentTarget.value }))
            }
            required disabled={true}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="phone-number" className="text-sm font-semibold text-foreground">
            Phone number
          </label>
          <Input
            id="phone-number"
            type="tel"
            autoComplete="tel"
            maxLength={20}
            placeholder="Your contact number"
            value={values.phone}
            onChange={(event) =>
              setValues((current) => ({ ...current, phone: event.currentTarget.value }))
            }
            // required 
            disabled={true}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email-address" className="text-sm font-semibold text-foreground">
            Email address
          </label>
          <Input
            id="email-address"
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder="you@example.com"
            value={values.email}
            onChange={(event) =>
              setValues((current) => ({ ...current, email: event.currentTarget.value }))
            }
            // required
            disabled={true}

          />
        </div>
        <div className="space-y-2">
          <label id="service-required-label" className="text-sm font-semibold text-foreground">
            Service required
          </label>
          <Select value={serviceRequired} onValueChange={onServiceChange}>
            <SelectTrigger aria-labelledby="service-required-label" aria-required="true">
              <SelectValue placeholder="Choose a service" />
            </SelectTrigger>
            <SelectContent>
              {enquiryServices.map((service) => (
                <SelectItem key={service} value={service}>
                  {service}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="enquiry-message" className="text-sm font-semibold text-foreground">
          Message
        </label>
        <Textarea
          id="enquiry-message"
          rows={4}
          maxLength={1500}
          placeholder="Tell us how we can help."
          value={values.message}
          onChange={(event) =>
            setValues((current) => ({ ...current, message: event.currentTarget.value }))
          }
          // required
          disabled={true}
        />
      </div>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          disabled={status === "pending"}
          className="w-full sm:w-auto"
          disabled={true}
        >
          {status === "pending" ? (
            <>
              <LoaderCircle aria-hidden="true" className="animate-spin" />
              Sending enquiry
            </>
          ) : (
            <>
              Submit Enquiry
              <ArrowRight aria-hidden="true" />
            </>
          )}
        </Button>
        <p className="max-w-[270px] text-xs leading-5 text-muted-foreground">
          Your contact details are used only to respond to this enquiry.
        </p>
      </div>

      <p
        aria-live="polite"
        role={status === "error" ? "alert" : "status"}
        className={`min-h-6 text-sm font-medium ${
          status === "error"
            ? "text-primary"
            : status === "success"
              ? "text-primary"
              : "text-muted-foreground"
        }`}
      >
        {statusMessage}
      </p>
    </form>
  );
}
