import { Button, ButtonInner, type ButtonStatus } from "./button";
import { Icon } from "./icons";

const labelsInLayout = ["idle", "loading", "success", "error"] as const;

type Props = {
  state: ButtonStatus;
  labels: Record<ButtonStatus, string>;
  disabled: boolean;
};

export function FeedbackSubmit({ state, labels, disabled }: Props) {
  return (
    <Button
      appearance="primary"
      className="feedback-submit"
      type="submit"
      status={state}
      aria-label={labels[state]}
      disabled={disabled}
    >
      <ButtonInner>
        <span className="submit-states" aria-hidden="true">
          {labelsInLayout.map(option => (
            <span className="submit-state" data-label={option} key={option}>
              {option !== "success" && <Icon name={option === "error" ? "alert" : "mail"} />}
              <span>{labels[option]}</span>
              {option === "success" && <Icon name="check" />}
            </span>
          ))}
        </span>
      </ButtonInner>
      <span className="submit-surface" aria-hidden="true" />
      <span className="submit-medallion" aria-hidden="true">
        <span className="submit-spinner" />
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path className="submit-check" d="m5 12 4 4L19 6" pathLength="1" strokeDasharray="1" />
        </svg>
      </span>
    </Button>
  );
}
