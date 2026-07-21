"use client";

import { useEffect, useRef } from "react";

/**
 * Injects schema.org JSON-LD as a non-executable
 * <script type="application/ld+json"> element.
 *
 * Why textContent injection (and not React children or raw HTML):
 *  - React HTML-escapes text children of a <script>, which would corrupt the
 *    JSON (every `"` becomes `&quot;`). Assigning `textContent` writes the value
 *    verbatim.
 *  - `textContent` is treated as character data, never parsed as markup, so
 *    there is no HTML/XSS surface — and `data` is built server-side from trusted
 *    static config (never user input).
 *  - Google reads JS-injected structured data, so this is indexed normally.
 */
export function JsonLd({ data }: { data: object }) {
  const ref = useRef<HTMLScriptElement>(null);
  const json = JSON.stringify(data);

  useEffect(() => {
    if (ref.current) ref.current.textContent = json;
  }, [json]);

  return <script ref={ref} type="application/ld+json" />;
}
