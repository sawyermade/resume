import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { About, Contact, Experience, Projects, Research, Work } from "@/components/Sections";
import { getProfile } from "@/lib/profile";

export default function Home() {
  const profile = getProfile();
  return (
    <>
      <Header name={profile.name} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Work profile={profile} />
        <Experience profile={profile} />
        <Research profile={profile} />
        <Projects profile={profile} />
        <Contact profile={profile} />
      </main>
      <footer className="mx-auto max-w-5xl px-5 py-10 font-mono text-xs text-muted">
        © {new Date().getFullYear()} {profile.name} · Built with Next.js from the same data as my resume ·{" "}
        <a href="https://github.com/sawyermade/resume" className="hover:text-accent">
          source
        </a>
      </footer>
    </>
  );
}
