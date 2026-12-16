import Link from "next/link";
import Logo from "@/components/brand/Logo";

export default function AuthLogo({ className = "" }) {
  return (
    <Link href="/" aria-label="Tellvira home" className={"flex w-fit text-foreground " + className}>
      <Logo
        size={24}
        className="gap-1.5 [&>span]:text-[15px] [&>span]:font-semibold"
        alignIconLeft
      />
    </Link>
  );
}
