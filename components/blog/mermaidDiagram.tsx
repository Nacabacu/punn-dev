'use client';

import { useTheme } from 'next-themes';
import { useEffect, useId, useState } from 'react';

interface MermaidDiagramProps {
  chart: string;
}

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
          theme: resolvedTheme === 'dark' ? 'dark' : 'neutral',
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
