import { HONEYPOT_FIELD } from "@/lib/honeypot";

/** Invisible to people and assistive tech; bots that fill it are discarded by /api/lead. */
export function HoneypotField() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}

export function readHoneypot(form: HTMLFormElement) {
  return { [HONEYPOT_FIELD]: String(new FormData(form).get(HONEYPOT_FIELD) ?? "") };
}
