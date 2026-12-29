#!/usr/bin/env python3
"""Extract V13.1 Unified assets, CSS, markup, and scripts into the Next.js app."""

from __future__ import annotations

import base64
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "reference" / "MADBAK-Studio-V13.1-Unified.html"
ASSET_DIR = ROOT / "public" / "v13" / "assets"
FONT_DIR = ROOT / "public" / "v13" / "fonts"
JS_DIR = ROOT / "public" / "v13" / "js"
JOURNAL_DIR = ROOT / "public" / "v13" / "journal"
SERVICES_DIR = ROOT / "public" / "v13" / "services"
APP_V13 = ROOT / "app" / "v13"

MIME_EXT = {
    "image/webp": "webp",
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/gif": "gif",
    "image/svg+xml": "svg",
    "font/ttf": "ttf",
    "font/otf": "otf",
    "font/woff": "woff",
    "font/woff2": "woff2",
    "application/font-sfnt": "ttf",
    "application/octet-stream": "bin",
}

DATA_URI_RE = re.compile(
    r"data:([a-zA-Z0-9.+-]+/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=\s]+)",
    re.I,
)

seen: dict[str, str] = {}


def ensure_dirs() -> None:
    for path in (ASSET_DIR, FONT_DIR, JS_DIR, JOURNAL_DIR, SERVICES_DIR, APP_V13):
        path.mkdir(parents=True, exist_ok=True)


def save_data_uri(mime: str, b64: str) -> str:
    payload = re.sub(r"\s+", "", b64)
    digest = hashlib.sha1(payload.encode("ascii")).hexdigest()[:16]
    key = f"{mime}:{digest}"
    if key in seen:
        return seen[key]
    ext = MIME_EXT.get(mime.lower(), "bin")
    folder = FONT_DIR if mime.lower().startswith("font/") else ASSET_DIR
    public_prefix = "/v13/fonts" if folder is FONT_DIR else "/v13/assets"
    filename = f"{digest}.{ext}"
    dest = folder / filename
    if not dest.exists():
        dest.write_bytes(base64.b64decode(payload))
    url = f"{public_prefix}/{filename}"
    seen[key] = url
    return url


def rewrite_data_uris(text: str) -> str:
    def repl(match: re.Match[str]) -> str:
        return save_data_uri(match.group(1), match.group(2))

    return DATA_URI_RE.sub(repl, text)


def split_css_blocks(css: str) -> list[tuple[str, str]]:
    blocks: list[tuple[str, str]] = []
    i = 0
    n = len(css)
    while i < n:
        while i < n and css[i].isspace():
            i += 1
        if i >= n:
            break
        if css.startswith("/*", i):
            end = css.find("*/", i + 2)
            i = n if end < 0 else end + 2
            continue
        if css[i] == "@":
            brace = css.find("{", i)
            semi = css.find(";", i)
            if brace < 0 or (semi != -1 and semi < brace):
                end = n if semi < 0 else semi + 1
                blocks.append(("raw", css[i:end]))
                i = end
                continue
            header = css[i:brace].strip()
            depth = 0
            j = brace
            while j < n:
                if css[j] == "{":
                    depth += 1
                elif css[j] == "}":
                    depth -= 1
                    if depth == 0:
                        j += 1
                        break
                j += 1
            blocks.append((header, css[brace + 1 : j - 1]))
            i = j
            continue
        brace = css.find("{", i)
        if brace < 0:
            blocks.append(("raw", css[i:]))
            break
        selector = css[i:brace].strip()
        depth = 0
        j = brace
        while j < n:
            if css[j] == "{":
                depth += 1
            elif css[j] == "}":
                depth -= 1
                if depth == 0:
                    j += 1
                    break
            j += 1
        blocks.append((selector, css[brace + 1 : j - 1]))
        i = j
    return blocks


def split_selector_list(selector: str) -> list[str]:
    parts: list[str] = []
    buf: list[str] = []
    depth = 0
    for ch in selector:
        if ch in "([{":
            depth += 1
        elif ch in ")]}":
            depth = max(0, depth - 1)
        if ch == "," and depth == 0:
            parts.append("".join(buf).strip())
            buf = []
            continue
        buf.append(ch)
    tail = "".join(buf).strip()
    if tail:
        parts.append(tail)
    return parts


def prefix_selector(selector: str, prefix: str) -> str:
    parts = []
    for sel in split_selector_list(selector):
        if not sel:
            continue
        if sel in {"html", "body", ":root"}:
            parts.append(prefix)
            continue
        if sel.startswith("html ") or sel.startswith("body "):
            parts.append(f"{prefix} {sel.split(' ', 1)[1]}")
            continue
        if sel.startswith(":root"):
            parts.append(prefix + sel[5:])
            continue
        parts.append(f"{prefix} {sel}")
    return ", ".join(parts)


def scope_css(css: str, prefix: str = ".mb-v13") -> str:
    out: list[str] = []
    for header, body in split_css_blocks(css):
        if header == "raw":
            out.append(body)
            continue
        lower = header.lower()
        if lower.startswith("@keyframes") or lower.startswith("@-webkit-keyframes"):
            out.append(f"{header}{{{body}}}")
            continue
        if lower.startswith("@font-face"):
            out.append(f"{header}{{{body}}}")
            continue
        if lower.startswith("@media") or lower.startswith("@supports") or lower.startswith("@layer"):
            out.append(f"{header}{{{scope_css(body, prefix)}}}")
            continue
        if header.startswith("@"):
            out.append(f"{header}{{{body}}}")
            continue
        out.append(f"{prefix_selector(header, prefix)}{{{body}}}")
    return "\n".join(out)


def extract_tag_blocks(html: str, tag: str) -> list[tuple[str, str]]:
    pattern = re.compile(rf"<{tag}\b([^>]*)>(.*?)</{tag}>", re.S | re.I)
    return [(m.group(1), m.group(2)) for m in pattern.finditer(html)]


def rewrite_production_lab_links(text: str) -> str:
    return (
        text.replace("https://www.madbak.art/lab/", "/lab/")
        .replace("https://madbak.art/lab/", "/lab/")
        .replace("http://www.madbak.art/lab/", "/lab/")
    )


def wrap_runtime(scripts: list[str]) -> str:
    body = "\n\n".join(scripts)
    return f"""/* MADBAK V13.1 studio runtime. Booted by the Next.js client after markup mounts. */
(function () {{
  if (window.__MB_V13_BOOTED) return;
  window.__MB_V13_BOOTED = true;

  const intervals = [];
  const timeouts = [];
  const rafs = [];
  const origSetInterval = window.setInterval.bind(window);
  const origSetTimeout = window.setTimeout.bind(window);
  const origRaf = window.requestAnimationFrame.bind(window);
  const origAdd = EventTarget.prototype.addEventListener;
  const abort = new AbortController();

  window.setInterval = function (fn, ms, ...rest) {{
    const id = origSetInterval(fn, ms, ...rest);
    intervals.push(id);
    return id;
  }};
  window.setTimeout = function (fn, ms, ...rest) {{
    const id = origSetTimeout(fn, ms, ...rest);
    timeouts.push(id);
    return id;
  }};
  window.requestAnimationFrame = function (fn) {{
    const id = origRaf(fn);
    rafs.push(id);
    return id;
  }};
  EventTarget.prototype.addEventListener = function (type, listener, options) {{
    if (listener && typeof listener === "object" && "handleEvent" in listener) {{
      const opts = typeof options === "boolean" ? {{ capture: options }} : {{ ...(options || {{}}) }};
      if (!opts.signal) opts.signal = abort.signal;
      return origAdd.call(this, type, listener, opts);
    }}
    const opts = typeof options === "boolean" ? {{ capture: options }} : {{ ...(options || {{}}) }};
    if (!opts.signal) opts.signal = abort.signal;
    return origAdd.call(this, type, listener, opts);
  }};

  window.__MB_V13_CLEANUP = function () {{
    abort.abort();
    intervals.forEach((id) => origSetInterval && clearInterval(id));
    timeouts.forEach((id) => clearTimeout(id));
    rafs.forEach((id) => cancelAnimationFrame(id));
    EventTarget.prototype.addEventListener = origAdd;
    window.setInterval = origSetInterval;
    window.setTimeout = origSetTimeout;
    window.requestAnimationFrame = origRaf;
    window.onscroll = null;
    window.__MB_V13_BOOTED = false;
  }};

  try {{
    if (!document.querySelector(".grain") || !document.getElementById("landing")) {{
      window.__MB_V13_BOOTED = false;
      return;
    }}
{body}
  }} catch (err) {{
    console.error("[madbak-v13] runtime error", err);
  }}
}})();
"""


def main() -> None:
    ensure_dirs()
    html = SRC.read_text(encoding="utf-8")

    styles = [body for _, body in extract_tag_blocks(html, "style")]
    scripts = extract_tag_blocks(html, "script")

    css = "\n\n".join(styles)
    css = rewrite_data_uris(css)
    scoped = scope_css(css)
    shield = """
/* Isolate V13 from Tailwind preflight without changing the approved look. */
html.mb-v13-active, html.mb-v13-active body {
  background: #0a0d18;
  color: #efeee9;
  margin: 0;
  font: 12px "Courier New", monospace;
}
.mb-v13, .mb-v13 * { box-sizing: border-box; }
.mb-v13 img, .mb-v13 svg { max-width: none; }
.mb-v13 button, .mb-v13 input, .mb-v13 textarea, .mb-v13 select {
  font: inherit;
}
.mb-v13 a { color: inherit; text-decoration: none; }
"""
    (APP_V13 / "v13.css").write_text(shield + "\n" + scoped, encoding="utf-8")

    markup = re.sub(r"<style\b[^>]*>.*?</style>", "", html, flags=re.S | re.I)
    markup = re.sub(r"<script\b[^>]*>.*?</script>", "", markup, flags=re.S | re.I)
    markup = rewrite_data_uris(markup)
    markup = rewrite_production_lab_links(markup)
    markup = re.sub(r"^<!doctype html>", "", markup, flags=re.I).strip()
    markup = re.sub(r"^<html[^>]*>", "", markup, flags=re.I)
    markup = re.sub(r"</html>\s*$", "", markup, flags=re.I)
    markup = re.sub(r"<meta[^>]*>", "", markup, flags=re.I)
    markup = re.sub(r"<title>.*?</title>", "", markup, flags=re.I | re.S)
    markup = markup.replace(
        '<iframe id="madbak-services-frame"',
        '<iframe id="madbak-services-frame" src="/v13/services/index.html"',
    )
    markup = markup.replace(
        '<iframe id="journal-frame"',
        '<iframe id="journal-frame" data-src="/v13/journal/index.html"',
    )
    markup = markup.replace("<img ", '<img loading="lazy" decoding="async" ')
    markup = markup.replace(
        '<button class=face',
        '<button class=face data-hero',
    )
    # Keep hero faces eager.
    markup = re.sub(
        r'(<button class=face data-hero[\s\S]*?</button>)',
        lambda m: m.group(1).replace(' loading="lazy"', ' loading="eager"'),
        markup,
        count=1,
    )

    badge_src = "/v13/assets/badge-192-5be4a646d4214276.webp"

    def fill_seal(match: re.Match[str]) -> str:
        tag = match.group(0)
        if "src=" in tag:
            return tag
        tag = tag.replace('loading="lazy"', 'loading="eager"')
        return tag[:-1] + f' src="{badge_src}">'

    markup = re.sub(r'<img\b[^>]*class="[^"]*mbSeal[^"]*"[^>]*>', fill_seal, markup)

    (APP_V13 / "markup.ts").write_text(
        "export const V13_MARKUP = " + json.dumps(markup) + ";\n",
        encoding="utf-8",
    )

    runtime_scripts: list[str] = []
    nested = {}
    for attrs, body in scripts:
        attrs_l = attrs.lower()
        if "madbak-services-src" in attrs_l:
            nested["services"] = json.loads(body)
            continue
        if "journal-source" in attrs_l:
            nested["journal"] = json.loads(body)
            continue
        if "madbak-services-frame" in body and "srcdoc" in body:
            continue
        if "journal-frame" in body and "srcdoc" in body:
            runtime_scripts.append(
                """
(() => {
  const f = document.getElementById("journal-frame");
  function load() {
    if (!f) return;
    if (location.hash === "#journal" && !f.getAttribute("src")) {
      f.setAttribute("src", f.getAttribute("data-src") || "/v13/journal/index.html");
    }
  }
  window.addEventListener("mbroute", load);
  load();
})();
"""
            )
            continue
        rewritten = rewrite_data_uris(body)
        rewritten = rewrite_production_lab_links(rewritten)
        if "DOMContentLoaded" in rewritten:
            rewritten = rewritten.replace(
                'document.addEventListener("DOMContentLoaded", () => {',
                "(() => {",
            )
            # original ends with `});` after the handler
            if rewritten.rstrip().endswith("});"):
                rewritten = rewritten.rstrip()[:-3] + "})();"
        runtime_scripts.append(rewritten)

    (JS_DIR / "runtime.js").write_text(
        wrap_runtime([script.rstrip() + ";" for script in runtime_scripts]),
        encoding="utf-8",
    )

    for name, doc in nested.items():
        rewritten = rewrite_data_uris(doc)
        rewritten = rewrite_production_lab_links(rewritten)
        if name == "services" and "/v13/js/gsap.min.js" not in rewritten:
            rewritten = rewritten.replace(
                "<title>MADBAK Studio — WHAT I DO V5.8</title>",
                "<title>MADBAK Studio — WHAT I DO V5.8</title>\n"
                '<script src="/v13/js/gsap.min.js"></script>',
                1,
            )
        target = (SERVICES_DIR if name == "services" else JOURNAL_DIR) / "index.html"
        target.write_text(rewritten, encoding="utf-8")

    manifest = {
        "assets": len(list(ASSET_DIR.glob("*"))),
        "fonts": len(list(FONT_DIR.glob("*"))),
        "unique_uris": len(seen),
        "css_bytes": (APP_V13 / "v13.css").stat().st_size,
        "markup_bytes": (APP_V13 / "markup.ts").stat().st_size,
        "runtime_bytes": (JS_DIR / "runtime.js").stat().st_size,
        "journal_bytes": (JOURNAL_DIR / "index.html").stat().st_size,
        "services_bytes": (SERVICES_DIR / "index.html").stat().st_size,
    }
    (APP_V13 / "extract-manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(json.dumps(manifest, indent=2))


if __name__ == "__main__":
    main()
