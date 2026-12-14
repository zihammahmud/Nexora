/**
 * Cytoscape stylesheet factory.
 *
 * Colors are read from the live DOM's computed CSS custom properties at
 * call time — so re-invoking buildGraphStyles() after a theme change is
 * all that's needed to restyle the graph. No color value is hardcoded.
 */
import type { StylesheetJson } from 'cytoscape'

import type { Theme } from '@/app/providers/ThemeProvider'

interface GraphColors {
  bg: string
  node: string
  nodeHighlight: string
  edge: string
  label: string
  labelSecondary: string
  accent: string
  accentSubtle: string
}

/** Read the current theme's graph tokens straight from computed styles. */
function readGraphColors(): GraphColors {
  const styles = getComputedStyle(document.documentElement)
  const token = (name: string): string => styles.getPropertyValue(name).trim()

  return {
    bg: token('--color-bg'),
    node: token('--color-graph-node'),
    nodeHighlight: token('--color-accent-hover'),
    edge: token('--color-graph-edge'),
    label: token('--color-text-primary'),
    labelSecondary: token('--color-text-secondary'),
    accent: token('--color-accent'),
    accentSubtle: token('--color-accent-subtle'),
  }
}

/** Map node kind → diameter in px (scaled later by node weight). */
const NODE_SIZE: Record<string, number> = {
  document: 34,
  entity: 26,
  concept: 20,
  topic: 16,
}

export function buildGraphStyles(): StylesheetJson[] {
  const colors = readGraphColors()

  return [
    {
      selector: 'core',
      style: {
        'active-bg-color': colors.accent,
        'selection-box-border-color': colors.accent,
        'selection-box-color': colors.accentSubtle,
      },
    },
    {
      selector: 'node',
      style: {
        'background-color': colors.node,
        'border-width': 2,
        'border-color': colors.bg,
        'label': 'data(label)',
        'font-size': '10px',
        'color': colors.label,
        'text-outline-color': colors.bg,
        'text-outline-width': 2,
        'text-valign': 'bottom',
        'text-margin-y': 4,
        width: 24,
        height: 24,
      },
    },
    // Per-kind sizing.
    { selector: 'node[kind = "document"]', style: { width: NODE_SIZE.document, height: NODE_SIZE.document } },
    { selector: 'node[kind = "entity"]', style: { width: NODE_SIZE.entity, height: NODE_SIZE.entity } },
    { selector: 'node[kind = "concept"]', style: { width: NODE_SIZE.concept, height: NODE_SIZE.concept } },
    { selector: 'node[kind = "topic"]', style: { width: NODE_SIZE.topic, height: NODE_SIZE.topic } },
    // Weight scaling: importance 0..1 → ±40% around kind size.
    { selector: 'node[weight]', style: { width: 'mapData(weight, 0, 1, 60%, 140%)', height: 'mapData(weight, 0, 1, 60%, 140%)' } },
    {
      selector: 'edge',
      style: {
        'width': 'mapData(weight, 0, 1, 1, 4)',
        'line-color': colors.edge,
        'target-arrow-color': colors.edge,
        'target-arrow-shape': 'triangle',
        'arrow-scale': 0.8,
        'curve-style': 'bezier',
        'label': 'data(label)',
        'font-size': '8px',
        'color': colors.labelSecondary,
        'text-rotation': 'autorotate',
        'text-margin-y': -6,
      },
    },
    {
      selector: ':selected',
      style: {
        'background-color': colors.nodeHighlight,
        'line-color': colors.accent,
        'target-arrow-color': colors.accent,
        'border-color': colors.accent,
        'border-width': 3,
      },
    },
    // Dimmer everything except a selected node's neighborhood.
    { selector: '.faded', style: { 'opacity': 0.18, 'text-opacity': 0.25 } },
  ]
}

/** Layout config shared by every graph view (buttery, deterministic-ish). */
export const GRAPH_LAYOUT = {
  name: 'cose',
  animate: true,
  animationDuration: 400,
  nodeRepulsion: 4500,
  idealEdgeLength: 120,
  gravity: 0.25,
  padding: 40,
  randomize: false,
} as const
