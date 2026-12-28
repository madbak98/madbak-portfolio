import type { Metadata } from "next";

import { JsonLd } from "./components/seo/JsonLd";
import { buildHomeMetadata, homeJsonLdGraph } from "./lib/seo";
import { V13Studio } from "./v13/V13Studio";

export const metadata: Metadata = buildHomeMetadata("en");

export default function Page() {
  return (
    <>
      <JsonLd data={homeJsonLdGraph()} />
      <script
        dangerouslySetInnerHTML={{
          __html: 'document.documentElement.classList.add("mb-v13-active")',
        }}
      />
      <V13Studio />
    </>
  );
}
