"use client";


interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function ScreenHeader({
  title,
  subtitle,
  centered = false,
  className = "",
}: ScreenHeaderProps) {
  return (
    <div className={`${centered ? "text-center px-1 mb-6 mt-2" : "px-5 mt-5"} ${className}`}>
      <h1
        className={`font-bold leading-tight bg-gradient-to-r from-[#FF6B4A] to-[#FFA94D] bg-clip-text text-transparent ${centered ? "text-[23px] md:text-[23px] mb-2 font-manrope" : "text-[23px] leading-[1.2]"
          } mb-4`}
        style={{ WebkitTextFillColor: "transparent" }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          className={`${centered
            ? "text-[17px] md:text-[19px] text-[#F06646]/90 font-medium font-manrope"
            : "mt-1.5 text-[15px] text-[#FF8A60]"
            }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
