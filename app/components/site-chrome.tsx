import Link from "next/link";
import { profile } from "../data/portfolio";

export function ProfileLinks() {
  return (
    <>
      <a href={profile.linkedIn} rel="noreferrer" target="_blank">
        LinkedIn
      </a>
      {profile.gitHub && (
        <a href={profile.gitHub} rel="noreferrer" target="_blank">
          GitHub
        </a>
      )}
      <Link href="/resume">Résumé</Link>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="shell site-footer">
      <p>Designed and built by {profile.name}</p>
      <nav aria-label="Profiles">
        <ProfileLinks />
      </nav>
    </footer>
  );
}
