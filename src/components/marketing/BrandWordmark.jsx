import Logo from "@/components/brand/Logo";

export function BrandWordmark({
  className = "",
  size = 40,
  boxClassName = "h-[60px] w-[253px]",
}) {
  return (
    <span
      className={`inline-flex ${boxClassName} max-w-full shrink-0 items-center ${className}`}
    >
      <Logo size={size} />
    </span>
  );
}
