// import { useState, type FormEvent } from "react";
// import { ArrowRight, LoaderCircle } from "lucide-react";
// import { useServerFn } from "@tanstack/react-start";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Textarea } from "@/components/ui/textarea";
// import { enquirySchema, enquiryServices } from "@/lib/enquiry-schema";
// import { submitWebsiteEnquiry } from "@/lib/website-enquiries.functions";

// const initialValues = {
//   full_name: "",
//   phone: "",
//   email: "",
//   message: "",
// };

// type FormValues = typeof initialValues;
// type SubmissionStatus = "idle" | "pending" | "success" | "error";

// export function AimContactForm({
//   serviceRequired,
//   onServiceChange,
// }: {
//   serviceRequired: string;
//   onServiceChange: (value: string) => void;
// }) {
//   const [values, setValues] = useState<FormValues>(initialValues);
//   const [status, setStatus] = useState<SubmissionStatus>("idle");
//   const [statusMessage, setStatusMessage] = useState("");
//   const submitEnquiry = useServerFn(submitWebsiteEnquiry);

//   const isPending = status === "pending";

//   // Clears any old success/error message as soon as the user edits the form.
//   const resetStatus = () => {
//     if (status === "success" || status === "error") {
//       setStatus("idle");
//       setStatusMessage("");
//     }
//   };

//   const updateField = (field: keyof FormValues, value: string) => {
//     setValues((current) => ({ ...current, [field]: value }));
//     resetStatus();
//   };

//   const handleServiceChange = (value: string) => {
//     onServiceChange(value);
//     resetStatus();
//   };

//   const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     if (isPending) return;

//     const parsed = enquirySchema.safeParse({ ...values, service_required: serviceRequired });

//     if (!parsed.success) {
//       setStatus("error");
//       setStatusMessage(
//         parsed.error.issues[0]?.message ?? "Please check your details and try again.",
//       );
//       return;
//     }

//     setStatus("pending");
//     setStatusMessage("");

//     try {
//       await submitEnquiry({ data: parsed.data });
//       setValues(initialValues);
//       onServiceChange("");
//       setStatus("success");
//       setStatusMessage(
//         "Thank you. Your enquiry has been received. For immediate help, call 97879 43444.",
//       );
//     } catch {
//       setStatus("error");
//       setStatusMessage(
//         "We couldn't save your enquiry. Please try again, or call 97879 43444 and we'll help you directly.",
//       );
//     }
//   };

//   return (
//     <form className="space-y-5" onSubmit={handleSubmit} noValidate>
//       <div className="grid gap-5 sm:grid-cols-2">
//         <div className="space-y-2">
//           <label htmlFor="full-name" className="text-sm font-semibold text-foreground">
//             Full name
//           </label>
//           <Input
//             id="full-name"
//             autoComplete="name"
//             maxLength={100}
//             placeholder="Your name"
//             value={values.full_name}
//             onChange={(event) => updateField("full_name", event.currentTarget.value)}
//             aria-required="true"
//             disabled={isPending}
//           />
//         </div>
//         <div className="space-y-2">
//           <label htmlFor="phone-number" className="text-sm font-semibold text-foreground">
//             Phone number
//           </label>
//           <Input
//             id="phone-number"
//             type="tel"
//             autoComplete="tel"
//             maxLength={20}
//             placeholder="Your contact number"
//             value={values.phone}
//             onChange={(event) => updateField("phone", event.currentTarget.value)}
//             disabled={isPending}
//           />
//         </div>
//         <div className="space-y-2">
//           <label htmlFor="email-address" className="text-sm font-semibold text-foreground">
//             Email address
//           </label>
//           <Input
//             id="email-address"
//             type="email"
//             autoComplete="email"
//             maxLength={254}
//             placeholder="you@example.com"
//             value={values.email}
//             onChange={(event) => updateField("email", event.currentTarget.value)}
//             disabled={isPending}
//           />
//         </div>
//         <div className="space-y-2">
//           <label id="service-required-label" className="text-sm font-semibold text-foreground">
//             Service required
//           </label>
//           <Select value={serviceRequired} onValueChange={handleServiceChange} disabled={isPending}>
//             <SelectTrigger aria-labelledby="service-required-label" aria-required="true">
//               <SelectValue placeholder="Choose a service" />
//             </SelectTrigger>
//             <SelectContent>
//               {enquiryServices.map((service) => (
//                 <SelectItem key={service} value={service}>
//                   {service}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>
//       </div>

//       <div className="space-y-2">
//         <label htmlFor="enquiry-message" className="text-sm font-semibold text-foreground">
//           Message
//         </label>
//         <Textarea
//           id="enquiry-message"
//           rows={4}
//           maxLength={1500}
//           placeholder="Tell us how we can help."
//           value={values.message}
//           onChange={(event) => updateField("message", event.currentTarget.value)}
//           disabled={isPending}
//         />
//       </div>

//       <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
//         <Button type="submit" size="lg" disabled={isPending} className="w-full sm:w-auto">
//           {isPending ? (
//             <>
//               <LoaderCircle aria-hidden="true" className="animate-spin" />
//               Sending enquiry
//             </>
//           ) : (
//             <>
//               Submit Enquiry
//               <ArrowRight aria-hidden="true" />
//             </>
//           )}
//         </Button>
//         <p className="max-w-[270px] text-xs leading-5 text-muted-foreground">
//           Your contact details are used only to respond to this enquiry.
//         </p>
//       </div>

//       <p
//         role={status === "error" ? "alert" : "status"}
//         className={`min-h-6 text-sm font-medium ${
//           status === "error"
//             ? "text-destructive"
//             : status === "success"
//               ? "text-primary"
//               : "text-muted-foreground"
//         }`}
//       >
//         {statusMessage}
//       </p>
//     </form>
//   );
// }


import { useState, type FormEvent } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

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

const EMAILJS_SERVICE_ID = import.meta.env["VITE_EMAILJS_SERVICE_ID"] as string | undefined;
const EMAILJS_TEMPLATE_ID = import.meta.env["VITE_EMAILJS_TEMPLATE_ID"] as string | undefined;
const EMAILJS_PUBLIC_KEY = import.meta.env["VITE_EMAILJS_PUBLIC_KEY"] as string | undefined;

const initialValues = {
  full_name: "",
  phone: "",
  email: "",
  message: "",
};

type FormValues = typeof initialValues;
type SubmissionStatus = "idle" | "pending" | "success" | "error";

export function AimContactForm({
  serviceRequired,
  onServiceChange,
}: {
  serviceRequired: string;
  onServiceChange: (value: string) => void;
}) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const isPending = status === "pending";

  // Clears any old success/error message as soon as the user edits the form.
  const resetStatus = () => {
    if (status === "success" || status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    resetStatus();
  };

  const handleServiceChange = (value: string) => {
    onServiceChange(value);
    resetStatus();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPending) return;

    const parsed = enquirySchema.safeParse({ ...values, service_required: serviceRequired });

    if (!parsed.success) {
      setStatus("error");
      setStatusMessage(
        parsed.error.issues[0]?.message ?? "Please check your details and try again.",
      );
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error("EmailJS environment variables are missing.");
      setStatus("error");
      setStatusMessage(
        "We couldn't send your enquiry right now. Please call 97879 43444 and we'll help you directly.",
      );
      return;
    }

    setStatus("pending");
    setStatusMessage("");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          full_name: parsed.data.full_name,
          phone: parsed.data.phone,
          email: parsed.data.email,
          service_required: parsed.data.service_required,
          message: parsed.data.message,
          submitted_at: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );

      setValues(initialValues);
      onServiceChange("");
      setStatus("success");
      setStatusMessage(
        "Thank you. Your enquiry has been received. For immediate help, call 97879 43444.",
      );
    } catch (error) {
      console.error("EmailJS send failed:", error);
      setStatus("error");
      setStatusMessage(
        "We couldn't send your enquiry. Please try again, or call 97879 43444 and we'll help you directly.",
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
            onChange={(event) => updateField("full_name", event.currentTarget.value)}
            aria-required="true"
            disabled={isPending}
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
            onChange={(event) => updateField("phone", event.currentTarget.value)}
            disabled={isPending}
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
            onChange={(event) => updateField("email", event.currentTarget.value)}
            disabled={isPending}
          />
        </div>
        <div className="space-y-2">
          <label id="service-required-label" className="text-sm font-semibold text-foreground">
            Service required
          </label>
          <Select value={serviceRequired} onValueChange={handleServiceChange} disabled={isPending}>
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
          onChange={(event) => updateField("message", event.currentTarget.value)}
          disabled={isPending}
        />
      </div>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={isPending} className="w-full sm:w-auto">
          {isPending ? (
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
        role={status === "error" ? "alert" : "status"}
        className={`min-h-6 text-sm font-medium ${
          status === "error"
            ? "text-destructive"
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