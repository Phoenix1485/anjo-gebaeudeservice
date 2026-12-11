export type IconName = "phone" | "mail" | "check" | "pin" | "arrow-up" | "arrow-up-right" | "alert" | "close";

const paths: Record<IconName, string> = {
  phone: "M5 3h4l2 5-2.5 2a14 14 0 0 0 5.5 5.5l2-2.5 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z",
  mail: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 1 9 7 9-7",
  check: "m5 12 4 4L19 6",
  pin: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  "arrow-up": "M12 19V5m-6 6 6-6 6 6",
  "arrow-up-right": "M6 18 18 6M8 6h10v10",
  alert: "M12 8v4m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  close: "m6 6 12 12M18 6 6 18",
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
