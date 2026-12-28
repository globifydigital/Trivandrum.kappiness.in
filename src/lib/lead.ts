import { z } from "zod";

/** Sent by the booking form, which has no email field. Never a real address. */
export const PLACEHOLDER_EMAIL = "no-email@kappiness.in";

const text = (max: number) => z.string().trim().max(max);
const singleLine = (max: number) =>
  text(max).transform((value) => value.replace(/\s+/g, " "));

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return (
    digits.length === 10 ||
    (digits.length === 11 && digits.startsWith("0")) ||
    (digits.length === 12 && digits.startsWith("91"))
  );
}

export const leadSchema = z.object({
  formType: singleLine(60).optional(),
  name: singleLine(200).pipe(z.string().min(1)),
  phone: singleLine(40).refine(isValidPhone, "Invalid phone number"),
  // Deliberately not format-checked: a mistyped email must not lose a lead
  // that still has a phone number.
  email: singleLine(320).optional(),
  service: singleLine(100).optional(),
  topic: singleLine(100).optional(),
  preferredSlot: singleLine(60).optional(),
  preferredTime: singleLine(60).optional(),
  message: text(5000).optional(),
  page: singleLine(2000).optional(),
  consent: z.boolean().optional(),
});

export type Lead = z.infer<typeof leadSchema> & {
  formType: string;
  page: string;
  submittedAt: string;
  timestamp: string;
};
