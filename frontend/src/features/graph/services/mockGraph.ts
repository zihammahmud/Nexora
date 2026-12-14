/**
 * TEMPORARY — deterministic mock graph generator.
 *
 * Generates a plausible GraphData snapshot from a numeric seed so the
 * Knowledge Graph page is demoable without a backend. The same seed
 * always produces the same graph (Stable for debugging/screenshots).
 *
 * DELETE this file when the real graph API service is implemented;
 * the page only calls generateMockGraph(), so swapping the source is
 * a one-line change there.
 */
import type {
  GraphData,
  GraphEdge,
  GraphEdgeKind,
  GraphNode,
  GraphNodeKind,
} from '../types/graph.types'

const NODE_KINDS: GraphNodeKind[] = ['document', 'entity', 'concept', 'topic']

const NODE_LABELS: Record<GraphNodeKind, string[]> = {
  document: [
    'Q3 Market Research Report',
    'Onboarding Flow Notes',
    'Competitor Analysis 2026',
    'API Integration Guide',
    'User Interview Transcripts',
    'Architecture Decision Record',
  ],
  entity: [
    'Nexora Inc.',
    'Acme Corp',
    'Dr. Elena Ruiz',
    'Platform Team',
    'Vertex AI',
    'Stripe',
  ],
  concept: [
    'Semantic Search',
    'Embedding Pipeline',
    'Knowledge Extraction',
    'Entity Resolution',
    'Graph Traversal',
    'Chunking Strategy',
  ],
  topic: [
    'Machine Learning',
    'Product Strategy',
    'Developer Experience',
    'Data Privacy',
    'Retrieval Quality',
  ],
}

const EDGE_KINDS: GraphEdgeKind[] = ['contains', 'references', 'related', 'derived']

const EDGE_LABELS: Record<GraphEdgeKind, string> = {
  contains: 'contains',
  references: 'references',
  related: 'related to',
  derived: 'derived from',
}

/** Tiny seeded PRNG (LCG) — deterministic across runs and machines. */
function createRng(seed: number): () => number {
  let state = seed >>> 0 || 1
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 0xffffffff
  }
}

function pick<T>(rng: () => number, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length)]
}

export function generateMockGraph(seed = 42): GraphData {
  const rng = createRng(seed)

  const nodes: GraphNode[] = []
  const usedLabels = new Set<string>()

  NODE_KINDS.forEach((kind) => {
    const pool = NODE_LABELS[kind]
    // 3-5 nodes per kind, unique labels.
    const count = 3 + Math.floor(rng() * 3)
    for (let i = 0; i < count && usedLabels.size < pool.length; i += 1) {
      let label = pick(rng, pool)
      while (usedLabels.has(`${kind}:${label}`)) label = pick(rng, pool)
      usedLabels.add(`${kind}:${label}`)
      nodes.push({
        id: `${kind}-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        kind,
        label,
        description: `A ${kind} node from the mock dataset — real content arrives with the backend.`,
        weight: 0.3 + rng() * 0.7,
      })
    }
  })

  // Connect: documents → entities/concepts, concepts ↔ topics, plus sprinkles.
  const edges: GraphEdge[] = []
  const seen = new Set<string>()
  const byKind = (kind: GraphNodeKind) => nodes.filter((n) => n.kind === kind)

  const link = (a: GraphNode, b: GraphNode) => {
    const key = `${a.id}->${b.id}`
    if (seen.has(key) || a.id === b.id) return
    seen.add(key)
    const kind = pick(rng, EDGE_KINDS)
    edges.push({
      id: `e-${key}`,
      source: a.id,
      target: b.id,
      kind,
      label: EDGE_LABELS[kind],
      weight: 0.3 + rng() * 0.7,
    })
  }

  byKind('document').forEach((doc) => {
    byKind('entity').slice(0, 2).forEach((e) => link(doc, e))
    byKind('concept').slice(0, 2).forEach((c) => link(doc, c))
  })
  byKind('concept').forEach((c) => {
    if (rng() > 0.35) link(c, pick(rng, byKind('topic')))
    if (rng() > 0.6) link(c, pick(rng, byKind('concept')))
  })

  return {
    nodes,
    edges,
    metadata: {
      nodeCount: nodes.length,
      edgeCount: edges.length,
      generatedAt: new Date().toISOString(),
      sourceDocumentCount: byKind('document').length,
    },
  }
}
