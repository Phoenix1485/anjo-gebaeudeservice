import { type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { Icon, type IconName } from "./icons";

type Variant = "roll" | "icon" | "fill" | "magnetic";
export type ButtonStatus = "idle" | "loading" | "success" | "error";
type Appearance = "primary" | "secondary" | "plain";

type Style = {
  variant?: Variant;
  appearance?: Appearance;
  className?: string;
};

export function buttonStyle({ variant, appearance = "plain", className }: Style = {}) {
  const base = appearance === "plain" ? "pressable" : `button button-${appearance}`;
  return { className: className ? `${base} ${className}` : base, "data-variant": variant };
}

type Props = Style & ComponentProps<"button"> & {
  status?: ButtonStatus;
  icon?: IconName;
  iconPosition?: "start" | "end";
};

export function Button({ appearance, variant, className, status, icon, iconPosition, children, type = "button", ...props }: Props) {
  const content = typeof children === "string" || (!children && icon)
    ? <ButtonContent variant={variant} icon={icon} iconPosition={iconPosition}>{typeof children === "string" ? children : undefined}</ButtonContent>
    : children;
  return (
    <button {...props} {...buttonStyle({ appearance, variant, className })} data-state={status} type={type}>
      {content}
    </button>
  );
}

function Roll({ label }: { label: string }) {
  const letterCount = Array.from(label.replace(/\s+/gu, "")).length;
  const stagger = Math.min(20, 220 / Math.max(1, letterCount - 1));
  let letterOffset = 0;

  return (
    <>
      <span className="sr-only">{label}</span>
      <span className="button-roll" aria-hidden="true">
        {label.split(/(\s+)/u).map((word, wordIndex) => {
          if (!word || /^\s+$/u.test(word)) return word;

          const letters = Array.from(word);
          const start = letterOffset;
          letterOffset += letters.length;

          return (
            <span className="button-roll-word" key={wordIndex}>
              {letters.map((letter, index) => (
                <span
                  className="button-roll-letter"
                  key={index}
                  style={{ "--letter-delay": `${Math.round((start + index) * stagger)}ms` } as CSSProperties}
                >
                  <span>{letter}</span>
                  <span>{letter}</span>
                </span>
              ))}
            </span>
          );
        })}
      </span>
    </>
  );
}

type Content = {
  children?: string;
  icon?: IconName;
  iconPosition?: "start" | "end";
  variant?: Variant;
};

export function ButtonContent({ children, icon, iconPosition = "start", variant }: Content) {
  const symbol = icon && (
    <span className="button-content-icon" aria-hidden="true">
      <Icon name={icon} />
      {variant === "icon" && <Icon name={icon} />}
    </span>
  );
  const label = children && (
    <span className="button-content-label">
      {variant === "roll" ? <Roll label={children} /> : children}
    </span>
  );
  const content = (
    <ButtonInner>
      {iconPosition === "start" && symbol}
      {label}
      {iconPosition === "end" && symbol}
    </ButtonInner>
  );

  return (
    <>
      <span className="button-content">{content}</span>
      {variant === "fill" && <span className="button-fill-overlay" aria-hidden="true">{content}</span>}
    </>
  );
}

export function ButtonInner({ children }: { children: ReactNode }) {
  return <span className="button-content-inner">{children}</span>;
}
