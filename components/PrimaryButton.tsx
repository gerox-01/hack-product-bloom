"use client";

/**
 * PrimaryButton
 * Gradient CTA button used across onboarding and other flows.
 */
interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
  style?: React.CSSProperties;
  id?: string;
}

export function PrimaryButton({
  children,
  onClick,
  disabled = false,
  type = "button",
  className = "",
  style,
  id,
}: PrimaryButtonProps) {
  return (
    <button
      id={id}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full max-w-[401px] mx-auto h-[56px] rounded-[23px] text-[#FAFAFA] font-medium tracking-wide flex items-center justify-center transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0px_4px_4px_rgba(0,0,0,0.05)] ${className}`}
      style={{
        background: disabled
          ? "var(--bloom-border)"
          : "linear-gradient(180deg, var(--bloom-accent) 0%, var(--bloom-gradient-to) 100%)",
        ...style
      }}
    >
      {children}
    </button>
  );
}
