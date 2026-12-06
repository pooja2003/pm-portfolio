import LiveApproval from "@/components/home/LiveApproval";
import { hero } from "@/lib/data/home";
import { profile } from "@/lib/data/profile";

export default function Hero() {
  return (
    <section
      className="hero px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-12 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-6">
        <div className="lg:col-span-7">
          <p className="label text-muted">
            {hero.eyebrow}
          </p>

          <h1 className="display mt-5 text-[clamp(2.7rem,7.2vw,7rem)] text-ink">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="block">
                {hero.lineA}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="block">
                <span className="accent text-[1.06em]">Then</span> {hero.lineB}
              </span>
            </span>
          </h1>

          <p
           
            className="mt-7 max-w-[34rem] text-pretty text-[1.08rem] leading-[1.55] text-ink-soft sm:text-[1.15rem]"
          >
            {hero.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="rounded-full bg-ink px-5 py-3 text-[0.92rem] font-medium text-paper transition-colors hover:bg-mark"
            >
              See the work
            </a>
            <a
              href={profile.resumeFile}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-ink/15 px-5 py-3 text-[0.92rem] font-medium text-ink transition-colors hover:border-ink"
            >
              Resume (PDF)
            </a>
          </div>
          <p className="mt-6 inline-flex items-center gap-2 text-[0.9rem] text-ink-soft">
            <span className="h-2 w-2 rounded-full bg-ok" aria-hidden />
            {hero.status}
          </p>
        </div>

        <div className="flex justify-start lg:col-span-5 lg:justify-end">
          <LiveApproval />
        </div>
      </div>
    </section>
  );
}
