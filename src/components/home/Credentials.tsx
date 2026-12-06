import { credentials } from "@/lib/data/home";

/** The facts a recruiter screens for, in one quiet row. */
export default function Credentials() {
  return (
    <section aria-label="Credentials" className="px-4 sm:px-6">
      <dl className="mx-auto grid max-w-[1440px] grid-cols-1 border-y border-rule sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-0">
        {credentials.map((c, i) => (
          <div
            key={c.v}
            className={`py-6 ${i > 0 ? "border-t border-rule sm:border-t-0" : ""} ${
              i >= 2 ? "sm:border-t lg:border-t-0" : ""
            } ${i > 0 ? "lg:border-l lg:pl-6" : ""} lg:pr-6`}
          >
            <dt className="label text-muted">{c.k}</dt>
            <dd className="mt-2 text-[1rem] leading-snug text-ink">{c.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
