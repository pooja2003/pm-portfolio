import Container from "@/components/Container";
import { profile } from "@/lib/data/profile";

export default function SiteFooter() {
  return (
    <footer data-site-footer className="border-t border-rule">
      <Container className="flex flex-col gap-3 py-8 text-[0.85rem] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {profile.name} · {profile.location}
        </p>
        <p className="flex gap-5">
          <a className="link-ink" href={`mailto:${profile.email}`}>Email</a>
          <a className="link-ink" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="link-ink" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="link-ink" href={profile.resumeFile}>Resume</a>
        </p>
      </Container>
    </footer>
  );
}
