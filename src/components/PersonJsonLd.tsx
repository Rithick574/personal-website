import { experiences } from "@/content/experience";
import { site } from "@/content/site";
import { techStack } from "@/content/stack";

/**
 * Structured data (schema.org JSON-LD) for the home page: tells search engines this site is
 * the profile page of a person, who they are, and which other profiles are theirs.
 * Check it with https://search.google.com/test/rich-results after deploying.
 */
export function PersonJsonLd() {
  if (!site.url) return null;
  const current = experiences.find((e) => e.current);
  const person = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    ...(site.avatar && { image: `${site.url}${site.avatar.src}` }),
    jobTitle: current?.role ?? site.title,
    description: site.bio,
    ...(current && { worksFor: { "@type": "Organization", name: current.company } }),
    homeLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
    },
    knowsAbout: ["Full stack development", "AI engineering", ...techStack.filter((t) =>
      ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "PostgreSQL", "Docker", "Kubernetes", "AWS"].includes(t),
    )],
    sameAs: [site.github.url, site.linkedin, site.x, site.medium].filter(Boolean),
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: { "@id": person["@id"] } },
      { "@type": "ProfilePage", url: site.url, name: `${site.name} | ${site.title}`, mainEntity: { "@id": person["@id"] }, isPartOf: { "@id": `${site.url}/#website` } },
      person,
    ],
  };
  return (
    <script
      type="application/ld+json"
      // `<` escaped so a string in the data can't close the script tag (Next.js JSON-LD guide).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
