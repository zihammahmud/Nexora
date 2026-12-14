/**
 * Nexora knowledge-graph domain model.
 *
 * This is the ONLY shape the UI understands. Cytoscape internals never
 * leak past the CytoscapeGraph component; the future FastAPI backend
 * maps its DTOs into these types at the service boundary.
 */

/** What a node represents in the knowledge graph. */
export type GraphNodeKind = 'document' | 'entity' | 'concept' | 'topic'

export interface GraphNode {
  /** Stable unique id — used as Cytoscape node id and React key. */
  id: string
  kind: GraphNodeKind
  label: string
  /** Optional longer text shown in inspectors/panels. */
  description?: string
  /** Relative importance 0..1 — drives rendered size. Defaults to 0.5. */
  weight?: number
}

export type GraphEdgeKind = 'contains' | 'references' | 'related' | 'derived'

export interface GraphEdge {
  /** Stable unique id — used as Cytoscape edge id. */
  id: string
  /** Node id — must reference an existing GraphNode. */
  source: string
  /** Node id — must reference an existing GraphNode. */
  target: string
  kind: GraphEdgeKind
  /** Relationship strength 0..1 — drives edge thickness. Defaults to 0.5. */
  weight?: number
  /** Optional human-readable verb shown on hover/select. */
  label?: string
}

/** Aggregate stats displayed in page headers and empty states. */
export interface GraphMetadata {
  nodeCount: number
  edgeCount: number
  /** ISO timestamp of when this snapshot was produced. */
  generatedAt: string
  /** Number of source documents that fed the graph. */
  sourceDocumentCount: number
}

export interface GraphData {
  nodes: GraphNode[]
  edges: GraphEdge[]
  metadata: GraphMetadata
}

/**
 * What is currently selected in a graph view.
 * At most one node XOR one edge is selected (null/null = background tap).
 */
export interface GraphSelection {
  node: GraphNode | null
  edge: GraphEdge | null
}

/** Canonical "nothing selected" value — use instead of literals. */
export const EMPTY_GRAPH_SELECTION: GraphSelection = { node: null, edge: null }

/** Type guard used by event handlers before emitting selection upward. */
export function isNodeData(data: Record<string, unknown>): data is GraphNode {
  return typeof data.id === 'string' && typeof data.label === 'string' && 'kind' in data
}
