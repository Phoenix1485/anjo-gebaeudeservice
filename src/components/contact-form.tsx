"use client";

import { useActionState } from "react";
import { sendInquiry, type InquiryState } from "@/app/kontakt/actions";
import type { site } from "@/content/site";
import { RouteLink } from "./route-link";

type Props = {
  copy: typeof site.contactPage.form;
  available: boolean;
  privacyHref: string;
  loadingLabel: string;
};

const initialState: InquiryState = { revision: 0, status: "idle" };

export function ContactForm({ copy, available, privacyHref, loadingLabel }: Props) {
  const [state, submit, pending] = useActionState(sendInquiry, initialState);
  const message = state.status === "idle" ? (!available && copy.unavailable) : copy[state.status];

  return (
    <form className="card inquiry-form" action={submit} data-reveal>
      <p className="inquiry-hint">{copy.requiredHint}</p>
      {message && (
        <p className="inquiry-status" data-status={state.status} role={state.status === "invalid" || state.status === "failed" ? "alert" : "status"}>
          {message}
        </p>
      )}
      <div className="inquiry-fields" key={state.revision}>
        {copy.fields.map(field => {
          const error = state.errors?.[field.name];
          const inputProps = {
            id: `inquiry-${field.name}`,
            name: field.name,
            required: field.required,
            defaultValue: state.values?.[field.name] ?? "",
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `inquiry-${field.name}-error` : undefined,
          };

          return (
            <div className="inquiry-field" key={field.name}>
              <label htmlFor={inputProps.id}>{field.label}{field.required && <span aria-hidden="true"> *</span>}</label>
              {field.type === "select" ? (
                <select {...inputProps} className="inquiry-select">
                  <option value="" disabled>{copy.selectPlaceholder}</option>
                  {copy.frequency.map(option => <option value={option.value} key={option.value}>{option.label}</option>)}
                </select>
              ) : field.type === "textarea" ? (
                <textarea {...inputProps} maxLength={field.maxLength} rows={4} />
              ) : (
                <input {...inputProps} type={field.type} maxLength={field.maxLength} autoComplete={"autoComplete" in field ? field.autoComplete : undefined} />
              )}
              {error && <p className="inquiry-error" id={inputProps["aria-describedby"]}>{error}</p>}
            </div>
          );
        })}
        <div hidden><input name="website" tabIndex={-1} autoComplete="off" /></div>
      </div>
      <p className="inquiry-hint">
        {copy.privacyText}{" "}
        <RouteLink className="text-link" href={privacyHref} loadingLabel={loadingLabel} data-underline>
          <span className="underline-label underline-label-visible">{copy.privacyLabel}</span>
        </RouteLink>
      </p>
      <button className="button button-primary" type="submit" disabled={!available || pending}>
        {pending ? copy.pending : copy.submit}
      </button>
    </form>
  );
}
