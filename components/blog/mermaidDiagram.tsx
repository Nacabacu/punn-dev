'use client';

import { useTheme } from 'next-themes';
import { useEffect, useId, useState } from 'react';

interface MermaidDiagramProps {
  chart: string;
  /** What the diagram shows (fence title or nearest heading); used as its accessible name. */
  label?: string;
}

// Keep each diagram at its natural size; the container scrolls sideways instead of shrinking text.
const NATURAL_SIZE = { useMaxWidth: false };

/** Builds Mermaid theme variables from the site's CSS tokens so diagrams match light/dark mode. */
const themeFromTokens = (dark: boolean) => {
  const styles = getComputedStyle(document.documentElement);
  const token = (name: string) => styles.getPropertyValue(name).trim();
  const [bg, surface, border, fg, muted, accent] = [
    '--bg',
    '--surface',
    '--border',
    '--fg',
    '--muted',
    '--accent',
  ].map(token);

  return {
    darkMode: dark,
    fontFamily: token('--font-geist-sans') || 'ui-sans-serif, system-ui',
    background: surface,
    primaryColor: bg,
    primaryTextColor: fg,
    primaryBorderColor: accent,
    secondaryColor: surface,
    tertiaryColor: bg,
    lineColor: muted,
    textColor: fg,
    actorBkg: bg,
    actorBorder: accent,
    actorTextColor: fg,
    actorLineColor: border,
    signalColor: fg,
    signalTextColor: fg,
    labelBoxBkgColor: bg,
    labelBoxBorderColor: accent,
    labelTextColor: fg,
    loopTextColor: fg,
    noteBkgColor: bg,
    noteBorderColor: border,
    noteTextColor: fg,
    activationBkgColor: surface,
    activationBorderColor: accent,
  };
};

/**
 * Mermaid is large, so it is loaded on demand only on pages that contain a diagram.
 * The source is shown until the SVG is ready, and with an explanation if rendering fails.
 */
const MermaidDiagram = ({ chart, label }: MermaidDiagramProps) => {
  const { resolvedTheme } = useTheme();
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [svg, setSvg] = useState<string>();
  const [failed, setFailed] = useState(false);
  const [fullSizeUrl, setFullSizeUrl] = useState<string>();

  useEffect(() => {
    let cancelled = false;
    // A blob URL lets "Open full size" show the SVG on its own in a new tab.
    let blobUrl: string | undefined;

    import('mermaid')
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          themeVariables: themeFromTokens(resolvedTheme === 'dark'),
          flowchart: NATURAL_SIZE,
          sequence: NATURAL_SIZE,
          class: NATURAL_SIZE,
          state: NATURAL_SIZE,
          er: NATURAL_SIZE,
          gantt: NATURAL_SIZE,
          journey: NATURAL_SIZE,
        });
        const result = await mermaid.render(id, chart);
        if (!cancelled) {
          blobUrl = URL.createObjectURL(new Blob([result.svg], { type: 'image/svg+xml' }));
          setSvg(result.svg);
          setFullSizeUrl(blobUrl);
          setFailed(false);
        }
      })
      .catch((error) => {
        console.error('Failed to render mermaid diagram', error);
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      if (blobUrl) URL.revokeObjectURL(blobUrl);
    };
  }, [chart, id, resolvedTheme]);

  const name = label ? `Diagram: ${label}` : 'Diagram';

  if (!svg) {
    return (
      <figure className="not-prose my-7">
        {failed && (
          <figcaption className="text-muted mb-2 text-left text-sm">
            This diagram couldn&apos;t be drawn, so its source is shown instead.
          </figcaption>
        )}
        <pre className="mermaid-source !my-0">{chart}</pre>
      </figure>
    );
  }

  return (
    <figure className="not-prose my-7">
      <div
        className="mermaid-diagram !my-0"
        role="img"
        aria-label={name}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <figcaption className="text-muted mt-2 flex flex-wrap items-start gap-x-5 gap-y-1 text-left text-sm">
        {fullSizeUrl && (
          <a
            href={fullSizeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-link underline-offset-4 hover:underline"
          >
            Open full size
          </a>
        )}
        <details className="min-w-0 grow">
          <summary className="hover:text-link w-fit cursor-pointer">Diagram source</summary>
          <pre className="mermaid-source !mt-2 !mb-0">{chart}</pre>
        </details>
      </figcaption>
    </figure>
  );
};

export default MermaidDiagram;
