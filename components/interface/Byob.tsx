"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BrandIcon } from "./BrandIcon";
import { Kicker } from "./Kicker";

const repo = "https://github.com/enginelabs-au/byob";
const versionFor = (os: Target) => os === "Windows" ? "1.3.0" : "1.3.1";
const release = (os: Target) => repo + `/releases/download/v${versionFor(os)}/`;
const base = "/downloads/byob/";
const installers = [
  { os: "Mac", label: "Mac", file: "byob-mac-1.3.1.pkg" },
  { os: "Windows", label: "Windows", file: "byob-windows-1.3.0.exe" },
  { os: "Linux DEB", label: "Debian or Ubuntu", file: "byob-linux-1.3.1.deb" },
  { os: "RPM", label: "Fedora", file: "byob-linux-1.3.1.rpm" },
] as const;
type Target = typeof installers[number]["os"];

function detectOS(): Target | null {
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod|CrOS/i.test(ua) ||
      (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1)) return null;
  const os = (navigator as Navigator & { userAgentData?: { platform: string } }).userAgentData?.platform || navigator.platform || ua;
  if (/^Win|Windows/i.test(os)) return "Windows";
  if (/Mac/i.test(os)) return "Mac";
  if (/Linux/i.test(os)) return /Fedora|Red Hat|CentOS|openSUSE/i.test(ua) ? "RPM" : "Linux DEB";
  return null;
}

// The OS is constant for the lifetime of this page. No browser event to subscribe to.
const subscribe = () => () => {};
const serverOS = () => null;

export function Byob() {
  const details = useRef<HTMLDetailsElement>(null);
  function revealLinks() {
    if (details.current?.open) details.current.scrollIntoView({ block: "nearest" });
  }
  const detected = useSyncExternalStore(subscribe, detectOS, serverOS);
  const [chosen, select] = useState<Target | null>(null);
  const target = chosen ?? detected;
  const versions = target ? [versionFor(target)] : [versionFor("Mac"), versionFor("Windows")];
  useEffect(revealLinks, [target]);

  return (
    <article className="panel byob">
      <Kicker text="A gift from Cam" />
      <h1>Bring Your Own Brain</h1>
      <p className="lede">A free desktop AI assistant. Chat offline after setup.</p>
      <a className="byob-repo" href={repo}>
        <BrandIcon id="github" />
        <span>View on GitHub</span>
        <span aria-hidden="true">↗</span>
      </a>
      <div className="panel-tabs" role="radiogroup" aria-label="Choose your computer">
        {installers.map(({ os, file }) => (
          <label key={file}>
            <input type="radio" name="byob-os" value={os} checked={target === os} onChange={() => select(os)} />
            <span>{os}</span>
          </label>
        ))}
      </div>
      <div className="byob-installers" aria-live="polite">
        <p>Choose an operating system.</p>
        {installers.map(({ os, label, file }) => (
          <div key={file} data-os={os}>
            <a className="byob-get" href={release(os) + file} title={file}>
              <span>Download · {label} · {file.split(".").pop()?.toUpperCase()}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>
            </a>
          </div>
        ))}
      </div>
      <p className="byob-small">8 GB RAM · 4 GB free · Internet for setup</p>
      <details ref={details} onToggle={revealLinks}><summary>Source &amp; verification</summary>
        {versions.map(version => {
          const docs = repo + `/blob/v${version}/`;
          const windows = version === versionFor("Windows");
          return (
            <div key={version} className={windows ? "proof-windows" : "proof-current"}>
              <p className="byob-small">BYOB {version} · Campbell John Douglas</p>
              <p className="byob-small"><a href={docs + "docs/setup.md"}>What gets installed</a> · <a href={docs + "docs/contents.md"}>File list</a> · <a href={docs + "verification/README.md"}>Verify</a></p>
              {target === "Mac" && <p className="byob-small">Signed by Campbell Douglas · Notarised by Apple</p>}
              {windows && <p className="byob-small">Windows requires Microsoft Edge WebView2 Runtime.</p>}
              {(target === "Linux DEB" || target === "RPM") && <p className="byob-small">Install with your package manager to include WebKitGTK.</p>}
              <div className="byob-links">
                <a href={base+`byob-source-${version}.zip`} download>Source ZIP</a>
                <a href={base+"LICENSE.txt"}>GPLv3</a>
                <a href={base+"NOTICE.txt"}>Credits</a>
                <a href={base+"SHA256SUMS.txt"}>SHA-256</a>
                {!windows && <>
                  <a href={base+"byob-linux-1.3.1.deb.asc"} download>DEB signature</a>
                  <a href={base+"byob-linux-1.3.1.rpm.asc"} download>RPM signature</a>
                  <a href={base+"byob-public.asc"} download>Linux public key</a>
                </>}
              </div>
            </div>
          );
        })}
      </details>
    </article>
  );
}
