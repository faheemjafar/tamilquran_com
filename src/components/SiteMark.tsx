import Image from "next/image";

export function SiteMark({ eager = false }: { eager?: boolean }) {
  return (
    <>
      <Image
        src="/logo.webp"
        alt=""
        width={40}
        height={40}
        loading={eager ? "eager" : "lazy"}
        className="size-10 shrink-0"
      />
      <span className="whitespace-nowrap text-xl tracking-tight">
        <span className="font-semibold text-fg">Tamil</span>
        <span className="font-semibold text-accent">Quran</span>
        <span className="text-muted">.com</span>
      </span>
    </>
  );
}
