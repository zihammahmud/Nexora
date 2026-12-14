/**
 * Typed React wrapper around Cytoscape — the ONLY file that imports it.
 *
 * Responsibilities:
 *  - mount/unmount the Cytoscape instance (StrictMode-safe)
 *  - sync data (nodes/edges) via cy.json() merge on prop change
 *  - restyle on theme change (rebuilds stylesheet from CSS tokens)
 *  - translate tap events into GraphSelection callbacks
 *  - ResizeObserver → cy.resize() + refit
 *  - viewport controls: zoom in / out / fit (imperative handle)
 */
import cytoscape, { type Core, type EventObject } from 'cytoscape'
import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react'
import type { ElementDefinition } from 'cytoscape'

import type { Theme } from '@/app/providers/ThemeProvider'
import {
  type GraphData,
  type GraphSelection,
  isNodeData,
  EMPTY_GRAPH_SELECTION,
} from '../types/graph.types'
import { buildGraphStyles, GRAPH_LAYOUT } from '../services/graphStyle'

import './CytoscapeGraph.css'

export interface CytoscapeGraphHandle {
  zoomIn: () => void
  zoomOut: () => void
  fit: () => void
  /** Clear selection programmatically (e.g. "close inspector" button). */
  clearSelection: () => void
}

interface CytoscapeGraphProps {
  data: GraphData
  theme: Theme
  onSelectionChange: (selection: GraphSelection) => void
}

/** Domain → Cytoscape element format. Ids are preserved verbatim. */
function toElements(data: GraphData): ElementDefinition[] {
  const nodes: ElementDefinition[] = data.nodes.map((node) => ({
    data: { ...node },
  }))
  const edges: ElementDefinition[] = data.edges.map((edge) => ({
    data: { ...edge },
  }))
  return [...nodes, ...edges]
}

/** Extract a GraphSelection from a Cytoscape tap event. */
function selectionFromEvent(event: EventObject): GraphSelection {
  const target = event.target
  if (target === event.cy || target.isEdge?.() === false && !target.isNode()) {
    return EMPTY_GRAPH_SELECTION
  }
  if (target.isNode() && isNodeData(target.data())) {
    return { node: target.data() as never, edge: null }
  }
  if (target.isEdge()) {
    return { node: null, edge: target.data() as never }
  }
  return EMPTY_GRAPH_SELECTION
}

export const CytoscapeGraph = forwardRef<CytoscapeGraphHandle, CytoscapeGraphProps>(
  function CytoscapeGraph({ data, theme, onSelectionChange }, ref) {
    const containerRef = useRef<HTMLDivElement>(null)
    const cyRef = useRef<Core | null>(null)
    const onSelectionRef = useRef(onSelectionChange)
    onSelectionRef.current = onSelectionChange

    // ----- Mount once (StrictMode-safe: create in effect, destroy in cleanup) -----
    useEffect(() => {
      if (!containerRef.current) return

      const cy = cytoscape({
        container: containerRef.current,
        style: buildGraphStyles(),
        layout: { ...GRAPH_LAYOUT },
        elements: [],
        wheelSensitivity: 0.3, // gentler zoom for trackpads
        minZoom: 0.2,
        maxZoom: 3,
      })
      cyRef.current = cy

      // Tap selection → typed callback upward.
      cy.on('tap', 'node, edge', (event) => {
        onSelectionRef.current(selectionFromEvent(event))
      })
      cy.on('tap', (event) => {
        if (event.target === cy) onSelectionRef.current(EMPTY_GRAPH_SELECTION)
      })

      // Keep the graph sized to its container.
      const observer = new ResizeObserver(() => {
        cy.resize()
        cy.fit(undefined, 30)
      })
      observer.observe(containerRef.current)

      return () => {
        observer.disconnect()
        cy.destroy()
        cyRef.current = null
      }
    }, [])

    // ----- Data sync: merge via cy.json so layout isn't re-run on every tweak -----
    useEffect(() => {
      const cy = cyRef.current
      if (!cy) return
      cy.json({ elements: toElements(data) })
      cy.layout({ ...GRAPH_LAYOUT, animate: false }).run()
      cy.fit(undefined, 30)
    }, [data])

    // ----- Theme sync: rebuild stylesheet from the new CSS tokens -----
    useEffect(() => {
      cyRef.current?.style(buildGraphStyles())
    }, [theme])

    // ----- Imperative viewport API for parent pages -----
    useImperativeHandle(ref, () => ({
      zoomIn: () => cyRef.current?.zoom({ level: cyRef.current.zoom() * 1.25, renderedPosition: centerOf(cyRef.current) }),
      zoomOut: () => cyRef.current?.zoom({ level: cyRef.current.zoom() / 1.25, renderedPosition: centerOf(cyRef.current) }),
      fit: () => cyRef.current?.fit(undefined, 30),
      clearSelection: () => {
        cyRef.current?.$(':selected').unselect()
        onSelectionRef.current(EMPTY_GRAPH_SELECTION)
      },
    }), [])

    return <div ref={containerRef} className="cytoscape-graph" role="application" aria-label="Knowledge graph" />
  },
)

function centerOf(cy: Core) {
  return { x: cy.width() / 2, y: cy.height() / 2 }
}
