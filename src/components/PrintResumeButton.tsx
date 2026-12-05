"use client";

export default function PrintResumeButton({
  className = "button button--primary",
  label = "View resume",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <button type="button" className={className} onClick={() => window.print()}>
      {label}
    </button>
  );
}
