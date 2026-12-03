import Image from "next/image";
import { partners } from "@/lib/content";

/** Partner and host marks, the way a conference page credits its institutions. */
export function PartnersStrip() {
  return (
    <section
      aria-label="Partner institutions"
      className="border-t border-line bg-white"
    >
      <div className="shell">
        <div className="flex flex-col gap-7 py-10 lg:flex-row lg:items-center lg:gap-14">
          <div className="shrink-0 lg:max-w-[15rem]">
            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-muted">
              In cooperation with
            </p>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-body">
              Universities and industry partners of the ATED conference series.
            </p>
          </div>

          <ul className="grid flex-1 grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((partner) => (
              <li key={partner.name} className="flex items-center">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={140}
                  height={44}
                  className="h-7 w-auto max-w-[7.5rem] object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
