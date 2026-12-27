"use client";

import { useEffect, useRef, useState } from "react";
import { Kicker } from "./Kicker";

const base = "/downloads/byob/";
const choices = {
  Mac: ["mac", "pkg"],
  Windows: ["windows", "exe"],
  Debian: ["linux", "deb"],
  Fedora: ["linux", "rpm"],
} as const;
type Target = keyof typeof choices;

export function Byob() {
  const details = useRef<HTMLDetailsElement>(null);
  function revealLinks() {
    if (details.current?.open) details.current.scrollIntoView({ block: "nearest" });
  }
  const [target, select] = useState<Target | null>(null);
  useEffect(() => {
    const ua = navigator.userAgent;
    if (/Android|iPhone|iPad|iPod|CrOS/i.test(ua) ||
        (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1)) return;
    const os = (navigator as Navigator & { userAgentData?: { platform: string } }).userAgentData?.platform || navigator.platform || ua;
    if (/^Win|Windows/i.test(os)) select("Windows");
    else if (/Mac/i.test(os)) select("Mac");
    else if (/Linux/i.test(os)) select(/Fedora|Red Hat|CentOS|openSUSE/i.test(ua) ? "Fedora" : "Debian");
  }, []);
  useEffect(revealLinks, [target]);
  const [system, ext] = target ? choices[target] : ["", ""];
  const file = base + "byob-" + system + "-1.3.0." + ext;
  return (
    <article className="panel byob">
      <Kicker text="A gift from Cam" />
      <h1>Bring Your Own Brain</h1>
      <p className="lede">A free desktop AI assistant. Set up in BYOB, then chat offline.</p>
      <div className="panel-tabs" role="group" aria-label="Choose your computer">
        {(Object.keys(choices) as Target[]).map(os =>
          <button key={os} type="button" aria-pressed={target === os} onClick={() => select(os)}>{os === "Debian" ? "Linux DEB" : os === "Fedora" ? "RPM" : os}</button>
        )}
      </div>
      <div aria-live="polite">
        {!target ? <p>Choose your computer’s operating system.</p> : <>
        {system === "linux" && <p>{ext === "deb" ? "Debian or Ubuntu · DEB" : "Fedora · RPM"}</p>}
        <a className="byob-get" href={file} download>
          <span>Download for {system === "linux" ? "Linux" : target} · {ext.toUpperCase()}</span>
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>
        </a>
        </>}
      </div>
      <p className="byob-small">8 GB RAM · 4 GB free space · Internet for setup</p>
      <details ref={details} onToggle={revealLinks}><summary>Source &amp; verification</summary>
        <p className="byob-small">BYOB 1.3.0 · Campbell John Douglas</p>
        {target === "Windows" && <p className="byob-small">Requires Microsoft Edge WebView2 Runtime.</p>}
        {system === "linux" && <p className="byob-small">Install with your package manager to include WebKitGTK.</p>}
        <div className="byob-links">
          <a href={base+"byob-source-1.3.0.zip"} download>Source code</a>
          <a href={base+"LICENSE.txt"}>GPLv3</a>
          <a href={base+"NOTICE.txt"}>Credits</a>
          <a href={base+"SHA256SUMS.txt"}>SHA-256</a>
          {system === "linux" && <><a href={file+".asc"} download>Signature</a><a href={base+"byob-public.asc"} download>Public key</a></>}
        </div>
      </details>
    </article>
  );
}
