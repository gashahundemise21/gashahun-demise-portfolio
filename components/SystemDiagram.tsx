import type { Project } from '@/lib/content';

// A project's architecture as columns, built from the components named in its documentation.
// Rendered as text so it stays readable, selectable and accessible.
export function SystemDiagram({ project }: { project: Project }) {
  const { lanes, nodes } = project.diagram;
  return (
    <figure className="figure" aria-label={project.name + ' architecture'}>
      <ol className="lanes" style={{ '--lanes': lanes.length } as React.CSSProperties}>
        {lanes.map((lane, i) => (
          <li key={lane}>
            <span className="lane-name">{lane}</span>
            <ul>
              {nodes[i].map(n => <li key={n}>{n}</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <figcaption>Architecture, drawn from the project&apos;s documentation or resume.</figcaption>
    </figure>
  );
}
