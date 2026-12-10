"use server";

import { site, type InquiryFieldName } from "@/content/site";
import { contactMailAvailable, sendContactMail } from "@/lib/contact-mail";

type FieldValues = Partial<Record<InquiryFieldName, string>>;

export type InquiryState = {
  revision: number;
  status: "idle" | "invalid" | "failed" | "unavailable" | "success";
  values?: FieldValues;
  errors?: FieldValues;
};

const form = site.contactPage.form;

export async function sendInquiry(previous: InquiryState, submission: FormData): Promise<InquiryState> {
  const revision = previous.revision + 1;
  const values: FieldValues = {};
  const errors: FieldValues = {};
  const frequency = form.frequency.find(option => option.value === submission.get("frequency"));

  for (const field of form.fields) {
    const raw = submission.get(field.name);
    const value = typeof raw === "string" ? raw.trim() : "";
    values[field.name] = value.slice(0, field.maxLength);

    if (
      (field.required && !value) ||
      value.length > field.maxLength ||
      (field.type === "select" && !frequency) ||
      (field.type === "email" && !/^[^\s@<>,;:"\\]+@[a-z\d.-]+\.[a-z\d-]+$/i.test(value)) ||
      (field.type === "tel" && value && !/^[+\d][\d\s()+./-]+$/.test(value))
    ) {
      errors[field.name] = field.error;
    }
  }

  if (!contactMailAvailable()) return { revision, status: "unavailable", values };
  if (submission.get("website")) return { revision, status: "failed", values };
  if (Object.keys(errors).length) return { revision, status: "invalid", values, errors };

  const text = form.fields
    .map(field => [field.label, field.name === "frequency" ? frequency?.label : values[field.name]])
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}\n${value}`)
    .join("\n\n");

  try {
    const sent = await sendContactMail({
      to: site.contact.email,
      replyTo: values.email ?? "",
      subject: form.mailSubject,
      text,
    });

    if (sent) return { revision, status: "success" };
  } catch {
    // Keep SMTP errors and submitted contact details out of the response.
  }

  return { revision, status: "failed", values };
}
