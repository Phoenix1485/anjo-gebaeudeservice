"use client";

import { type FormEvent, useActionState, useEffect, useRef, useState } from "react";
import { sendInquiry, type InquiryState } from "@/app/kontakt/actions";
import type { site } from "@/content/site";
import type { ButtonStatus } from "./button";
import { FeedbackSubmit } from "./feedback-submit";
import { RouteLink } from "./route-link";
import { StatusToast } from "./status-toast";

type Props = {
  copy: typeof site.contactPage.form;
  available: boolean;
  privacyHref: string;
  loadingLabel: string;
};

const initialState: InquiryState = { revision: 0, status: "idle" };
const submitStates = {
  idle: "idle",
  invalid: "error",
  failed: "error",
  unavailable: "idle",
  success: "success",
} as const satisfies Record<InquiryState["status"], ButtonStatus>;

export function ContactForm({ copy, available, privacyHref, loadingLabel }: Props) {
  const [state, submit, pending] = useActionState(sendInquiry, initialState);
  const [clearedRevision, setClearedRevision] = useState(state.revision);
  const [presentedRevision, setPresentedRevision] = useState(state.revision);
  const formRef = useRef<HTMLFormElement>(null);
  const submitStarted = useRef<number | null>(null);
  const canSend = available && state.status !== "unavailable";
  const isSending = pending || (state.status === "success" && presentedRevision !== state.revision);
  const result = isSending ? "idle" : state.status;
  const message = state.status === "idle" ? (!available && copy.unavailable) : copy[state.status];
  const buttonState = isSending ? "loading" : clearedRevision === state.revision ? "idle" : submitStates[result];
  const notice = result !== "idle"
    ? { revision: state.revision, message: copy.toast[result], tone: result === "success" ? "success" as const : "error" as const }
    : null;

  useEffect(() => {
    const started = submitStarted.current;
    submitStarted.current = null;

    if (state.status === "invalid") {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }

    if (state.status !== "success" || started === null) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reduced ? 0 : Math.max(0, 360 - (performance.now() - started));
    const reveal = window.setTimeout(() => setPresentedRevision(state.revision), delay);
    const reset = window.setTimeout(() => setClearedRevision(state.revision), delay + 2100);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(reset);
    };
  }, [state.revision, state.status]);

  function preventRepeat(event: FormEvent<HTMLFormElement>) {
    if (submitStarted.current !== null || isSending || !canSend || buttonState === "success") {
      event.preventDefault();
      return;
    }
    submitStarted.current = performance.now();
  }

  return (
    <>
      <form
        className="card inquiry-form"
        action={submit}
        onSubmit={preventRepeat}
        onChange={() => { if (buttonState === "error") setClearedRevision(state.revision); }}
        data-reveal
        ref={formRef}
        tabIndex={-1}
      >
        <p className="inquiry-hint">{copy.requiredHint}</p>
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
        <FeedbackSubmit
          state={buttonState}
          disabled={!canSend || isSending || buttonState === "success"}
          labels={{
            idle: copy.submit,
            loading: copy.pending,
            success: copy.submitted,
            error: result === "invalid" ? copy.reviewFields : copy.retry,
          }}
        />
        {message && !isSending && <p className="inquiry-status" data-status={state.status}>{message}</p>}
      </form>
      <StatusToast
        notice={notice}
        pendingMessage={isSending ? copy.pending : ""}
        closeLabel={copy.toast.close}
        returnFocus={() => formRef.current?.focus({ preventScroll: true })}
      />
    </>
  );
}
