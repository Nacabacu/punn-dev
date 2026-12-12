'use client';

import { useTheme } from 'next-themes';
import { useEffect, useId, useState } from 'react';

interface MermaidDiagramProps {
  chart: string;
}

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
 * The source is shown until the SVG is ready (and if rendering fails).
 */
const MermaidDiagram = ({ chart }: MermaidDiagramProps) => {
  const { resolvedTheme } = useTheme();
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [svg, setSvg] = useState<string>();

  useEffect(() => {
    let cancelled = false;

    import('mermaid')
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          themeVariables: themeFromTokens(resolvedTheme === 'dark'),
        });
        const result = await mermaid.render(id, chart);
        if (!cancelled) setSvg(result.svg);
      })
      .catch((error) => console.error('Failed to render mermaid diagram', error));

    return () => {
      cancelled = true;
    };
  }, [chart, id, resolvedTheme]);

  if (!svg) {
    return <pre className="mermaid-source">{chart}</pre>;
  }

  return (
    <div
      className="mermaid-diagram not-prose"
      role="img"
      aria-label="Diagram"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
};

export default MermaidDiagram;
