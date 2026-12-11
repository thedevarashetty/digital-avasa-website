import Image from "next/image";

/** Official Digital Avasa artwork (vector, rebuilt from the approved logo). Never retype the name. */
export function Logo({
  variant = "color",
  className = "h-8 w-auto",
  priority = false,
}: {
  variant?: "color" | "reversed";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={variant === "color" ? "/brand/logo-horizontal.svg" : "/brand/logo-horizontal-reversed.svg"}
      alt="Digital Avasa"
      width={775}
      height={130}
      className={className}
      priority={priority}
      unoptimized
    />
  );
}

export function Symbol({ variant = "color", className = "h-8 w-8" }: { variant?: "color" | "reversed"; className?: string }) {
  return (
    <Image
      src={variant === "color" ? "/brand/symbol.svg" : "/brand/symbol-reversed.svg"}
      alt=""
      aria-hidden="true"
      width={128}
      height={128}
      className={className}
      unoptimized
    />
  );
}
