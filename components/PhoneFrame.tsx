/**
 * PhoneFrame
 * Centers content at phone width with white/dark sides.
 * Layout: | bg | [390px content] | bg |
 */
interface PhoneFrameProps {
  children: React.ReactNode;
  className?: string;
}

export function PhoneFrame({ children, className = "" }: PhoneFrameProps) {
  return (
    <div
      className="min-h-screen bg-[var(--bloom-bg)] flex justify-center items-center"
      style={{ minHeight: "100dvh" }}
    >
      <div
        className={`relative w-full bg-[#F6F6F6] overflow-hidden sm:max-w-[400px] 
          sm:rounded-[48px] sm:shadow-[0_0_0_6px_#000000,0_20px_50px_rgba(0,0,0,0.2)] 
          sm:border-[1px] sm:border-black ${className} px-2`}
        style={{ minHeight: "100dvh", height: "100dvh" }}
      >
        {children}
      </div>
    </div>
  );
}
