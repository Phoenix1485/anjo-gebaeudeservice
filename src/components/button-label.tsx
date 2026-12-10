import { ButtonLabelWave } from "./button-label-wave";
import { Icon } from "./icons";

type Props = {
  children: string;
  icon?: "phone" | "mail";
};

export function ButtonLabel({ children, icon }: Props) {
  const wave = children.split(/(\s+)/).map((part, partIndex) => {
    if (/^\s+$/.test(part)) return part;

    return (
      <span className="button-label-word" key={partIndex}>
        {Array.from(part, (letter, index) => (
          <span className="button-label-letter" key={index}>{letter}</span>
        ))}
      </span>
    );
  });

  return (
    <span className="button-label">
      {icon && (
        <span className="button-label-icon" aria-hidden="true">
          <span className="button-label-current"><Icon name={icon} /></span>
          <span className="button-label-next"><Icon name={icon} /></span>
        </span>
      )}
      <span className="sr-only">{children}</span>
      <ButtonLabelWave>{wave}</ButtonLabelWave>
    </span>
  );
}
