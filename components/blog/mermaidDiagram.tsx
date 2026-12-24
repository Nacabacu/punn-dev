'use client';

import { faExpand, faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTheme } from 'next-themes';
import { useEffect, useId, useMemo, useRef, useState } from 'react';

interface MermaidDiagramProps {
  chart: string;
  /** What the diagram shows (fence title or nearest heading); used as its accessible name. */
  label?: string;
}

/**
 * In the article a diagram fits the column (Mermaid's default `width="100%"` plus a max-width).
 * The expanded view sets the SVG to its natural pixel width instead, so text reads at full size.
 */
const toNaturalSize = (svg: string, id: string) => {
  // A second copy of the SVG needs its own ids, or its styles and arrow markers collide with the first.
  svg = svg.replaceAll(id, `${id}-full`);
  const width = svg.match(/viewBox="[\d.-]+ [\d.-]+ ([\d.]+) [\d.]+"/)?.[1];
  if (!width) return svg;
  return svg
    .replace(/(<svg[^>]*?)\swidth="100%"/, `$1 width="${width}"`)
    .replace(/(<svg[^>]*?)\sstyle="max-width:[^"]*"/, '$1');
};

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
  const dialogRef = useRef<HTMLDialogElement>(null);
  // The full-size copy is only in the page while the popup is open.
  const [expanded, setExpanded] = useState(false);
  const expandedSvg = useMemo(() => (svg ? toNaturalSize(svg, id) : undefined), [svg, id]);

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
        if (!cancelled) {
          setSvg(result.svg);
          setFailed(false);
        }
      })
      .catch((error) => {
        console.error('Failed to render mermaid diagram', error);
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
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
        <button
          type="button"
          data-track="diagram_expanded"
          data-track-diagram={label}
          onClick={() => {
            setExpanded(true);
            dialogRef.current?.showModal();
          }}
          className="hover:text-link -my-1 inline-flex cursor-pointer items-center gap-1.5 py-1"
        >
          <FontAwesomeIcon icon={faExpand} className="size-3" />
          Expand
        </button>
        <details className="min-w-0 grow">
          <summary className="hover:text-link w-fit cursor-pointer">Diagram source</summary>
          <pre className="mermaid-source !mt-2 !mb-0">{chart}</pre>
        </details>
      </figcaption>

      {/* In-page popup at natural size; Esc, the close button or a click on the backdrop closes it. */}
      <dialog
        ref={dialogRef}
        aria-label={name}
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="mermaid-dialog"
      >
        <div className="flex shrink-0 justify-end p-2">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="text-muted hover:text-fg bg-surface grid size-9 shrink-0 cursor-pointer place-items-center rounded-md"
          >
            <FontAwesomeIcon icon={faXmark} />
            <span className="sr-only">Close</span>
          </button>
        </div>
        <div className="popup-body">
          <div
            className="w-max px-6 pb-6"
            role="img"
            aria-label={name}
            dangerouslySetInnerHTML={{ __html: expanded ? (expandedSvg ?? '') : '' }}
          />
        </div>
      </dialog>
    </figure>
  );
};

export default MermaidDiagram;
