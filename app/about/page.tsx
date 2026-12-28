import type { Metadata } from "next";

import { JsonLd } from "../components/seo/JsonLd";
import { buildAboutMetadata, buildAboutPageJsonLd } from "../lib/seo";
import { V13Studio } from "../v13/V13Studio";

export const metadata: Metadata = buildAboutMetadata("en");

export default function Page() {
  return (
    <>
      <JsonLd data={buildAboutPageJsonLd("en")} />
      <script
        dangerouslySetInnerHTML={{
          __html: 'document.documentElement.classList.add("mb-v13-active")',
        }}
      />
      <V13Studio initialHash="#about" />
    </>
  );
}
