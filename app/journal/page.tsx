import type { Metadata } from "next";

import { JsonLd } from "../components/seo/JsonLd";
import { V13Studio } from "../v13/V13Studio";
import { absoluteUrl, SITE_NAME } from "../lib/site";

const TITLE = "MADBAK Journal — Zine Machine";
const DESCRIPTION =
  "Interactive MADBAK Journal: six physical magazine issues from the Zine Machine, with article reading, covers, and studio navigation.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl("/journal") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/journal"),
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function JournalPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          url: absoluteUrl("/journal"),
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: 'document.documentElement.classList.add("mb-v13-active")',
        }}
      />
      <V13Studio initialHash="#journal" />
    </>
  );
}
