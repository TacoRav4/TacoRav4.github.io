"use client";

import type { ReactNode } from "react";
import {
  audienceDocumentLinks,
  audienceHref,
  useAudienceRoute,
} from "./audience-route";
import { sitePath } from "./site-path";

export function AudienceLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const route = useAudienceRoute();
  return (
    <a className={className} href={sitePath(audienceHref(href, route))}>
      {children}
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <AudienceLink className="wordmark" href="/">
        Zihao (Jason) Zhang
      </AudienceLink>
      <nav aria-label="Primary">
        <AudienceLink href="/#work">Work</AudienceLink>
        <AudienceLink href="/#writing">Writing</AudienceLink>
        <AudienceLink href="/#approach">Approach</AudienceLink>
        <AudienceLink href="/#about">About</AudienceLink>
        <AudienceLink href="/#contact">Contact</AudienceLink>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const resumeLink = audienceDocumentLinks.industry;
  const cvLink = audienceDocumentLinks.research;

  return (
    <footer className="site-footer" id="contact">
      <div className="footer-summary">
        <span>Zihao (Jason) Zhang · Research Engineer</span>
        <p>
          M.S. in Cognitive and Information Sciences, UC Merced (2026). Open to
          PhD research positions and machine-learning roles.
        </p>
      </div>
      <nav aria-label="Contact">
        <a
          href="https://github.com/TacoRav4"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/jasonzzh"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a href="mailto:jasonzhang5@ucmerced.edu">Email</a>
        <a
          href={sitePath(resumeLink.href)}
          download={resumeLink.download}
        >
          {resumeLink.label}
        </a>
        <a
          href={sitePath(cvLink.href)}
          download={cvLink.download}
        >
          {cvLink.label}
        </a>
      </nav>
    </footer>
  );
}

export function SkipLink() {
  return (
    <a className="skip-link" href="#main">
      Skip to content
    </a>
  );
}
