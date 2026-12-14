/**
 * Knowledge Graph page — Phase 6.
 *
 * TEMPORARY data source: generateMockGraph(). When the backend graph
 * API lands, replace the useMemo below with a service call — nothing
 * else in this file changes.
 */
import { useMemo, useRef, useState } from 'react'
import { Maximize, RotateCcw, Waypoints, X, ZoomIn, ZoomOut } from 'lucide-react'

import { useTheme } from '@/app/providers/ThemeProvider'
import { Button } from '@/components/common/Button'
import { EmptyState } from '@/components/common/EmptyState'
import {
  CytoscapeGraph,
  type CytoscapeGraphHandle,
} from '@/features/graph/components/CytoscapeGraph'
import { generateMockGraph } from '@/features/graph/services/mockGraph'
import {
  EMPTY_GRAPH_SELECTION,
  type GraphNodeKind,
  type GraphSelection,
} from '@/features/graph/types/graph.types'

import './GraphPage.css'

/** Dot sizes per kind — TEMPORARY until per-kind colors land in the stylesheet. */
const LEGEND_SIZES: Record<GraphNodeKind, number> = {
  document: 34,
  entity: 26,
  concept: 20,
  topic: 16,
}

const KIND_DESCRIPTIONS: Record<GraphNodeKind, string> = {
  document: 'Source documents ingested into the graph',
  entity: 'People, organizations, products mentioned',
  concept: 'Ideas and techniques extracted from text',
  topic: 'High-level themes clustering the graph',
}

export default function GraphPage() {
  const { theme } = useTheme()
  const graphRef = useRef<CytoscapeGraphHandle>(null)

  const [seed, setSeed] = useState(42)
  const [selection, setSelection] = useState<GraphSelection>(EMPTY_GRAPH_SELECTION)

  const data = useMemo(() => generateMockGraph(seed), [seed])

  const handleCloseInspector = () => {
    setSelection(EMPTY_GRAPH_SELECTION)
    graphRef.current?.clearSelection()
  }

  if (data.nodes.length === 0) {
    return (
      <EmptyState
        icon={Waypoints}
        title="Your knowledge graph is empty"
        description="Documents you ingest will appear here as an interactive graph of entities, concepts, and topics. Document upload arrives with the backend integration."
      />
    )
  }

  return (
    <div className="graph-page">
      <div className="graph-page__toolbar">
        <div className="graph-page__controls">
          <Button variant="ghost" size="sm" onClick={() => graphRef.current?.zoomIn()} aria-label="Zoom in">
            <ZoomIn size={16} aria-hidden="true" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => graphRef.current?.zoomOut()} aria-label="Zoom out">
            <ZoomOut size={16} aria-hidden="true" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => graphRef.current?.fit()} aria-label="Fit graph to view">
            <Maximize size={16} aria-hidden="true" />
          </Button>
        </div>

        <span className="graph-page__stats">
          {data.metadata.nodeCount} nodes · {data.metadata.edgeCount} edges ·{' '}
          {data.metadata.sourceDocumentCount} documents
        </span>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setSeed((s) => s + 1)
            handleCloseInspector()
          }}
        >
          <RotateCcw size={16} aria-hidden="true" />
          Regenerate graph
        </Button>
      </div>

      <div className="graph-page__canvas">
        <CytoscapeGraph
          ref={graphRef}
          data={data}
          theme={theme}
          onSelectionChange={setSelection}
        />

        <ul className="graph-page__legend" aria-label="Node kinds">
          {(Object.keys(LEGEND_SIZES) as GraphNodeKind[]).map((kind) => (
            <li key={kind}>
              <span
                className="graph-page__legend-dot"
                style={{ width: LEGEND_SIZES[kind] / 2, height: LEGEND_SIZES[kind] / 2 }}
              />
              <span className="graph-page__legend-text">
                <strong>{kind}</strong>
                {KIND_DESCRIPTIONS[kind]}
              </span>
            </li>
          ))}
        </ul>

        {(selection.node ?? selection.edge) && (
          <aside className="graph-inspector" aria-label="Selection details">
            <header className="graph-inspector__header">
              <h2 className="graph-inspector__title">
                {selection.node?.label ?? selection.edge?.label ?? 'Relationship'}
              </h2>
              <button
                type="button"
                className="icon-btn"
                onClick={handleCloseInspector}
                aria-label="Close inspector"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </header>

            <dl className="graph-inspector__body">
              {selection.node && (
                <>
                  <dt>Kind</dt>
                  <dd>{selection.node.kind}</dd>
                  {selection.node.description && (
                    <>
                      <dt>Summary</dt>
                      <dd>{selection.node.description}</dd>
                    </>
                  )}
                  <dt>Importance</dt>
                  <dd>{Math.round((selection.node.weight ?? 0.5) * 100)}%</dd>
                </>
              )}
              {selection.edge && (
                <>
                  <dt>Relationship</dt>
                  <dd>{selection.edge.label ?? selection.edge.kind}</dd>
                  <dt>Strength</dt>
                  <dd>{Math.round((selection.edge.weight ?? 0.5) * 100)}%</dd>
                  <dt>Between</dt>
                  <dd>
                    {data.nodes.find((n) => n.id === selection.edge?.source)?.label ?? selection.edge.source}
                    {' → '}
                    {data.nodes.find((n) => n.id === selection.edge?.target)?.label ?? selection.edge.target}
                  </dd>
                </>
              )}
            </dl>

            <p className="graph-inspector__note">
              Full details, source citations, and traversal arrive with the backend integration.
            </p>
          </aside>
        )}
      </div>
    </div>
  )
}
