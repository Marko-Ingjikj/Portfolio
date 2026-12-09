import Link from "next/link";

export function Navbar() {
  return (
    <div className="bg-color-surface border-color-border border-b px-10 py-2 flex items-center justify-center sticky top-0">
      <div className="flex items-center justify-between w-11/12 max-w-7xl">
        <div className="flex gap-1.5 items-center">
          <div className="bg-black rounded-xl h-10 w-10 flex justify-center items-center text-white font-bold">
            <span>MI</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="leading-none font-bold">Marko Ingjikj</span>
            <span className="leading-none text-color-ink-muted">
              Web Developer
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <Link href={"/experience"}>Experience</Link>
            <Link href={"/portfolio"}>Portfolio</Link>
            <Link href={"/Contact"}>Contact</Link>
          </div>
          <div className="bg-color-accent-default px-2.5 py-0.5 rounded-2xl">
            <span className="text-white text-14 font-bold">
              Available for work
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
