/**
 * Nexora document domain model.
 *
 * The ONLY shape document UI understands. When the FastAPI documents
 * endpoints land, map DTOs → these types at the service boundary and
 * nothing upstream changes.
 */

/** Lifecycle of an ingested document. */
export type DocumentStatus = 'processing' | 'ready' | 'failed'

/** Coarse file classification — drives icon, color, and future filters. */
export type DocumentKind = 'pdf' | 'markdown' | 'text' | 'code' | 'data' | 'other'

export interface DocumentItem {
  /** Stable unique id — React key and future API identifier. */
  id: string
  /** Original file name including extension. */
  name: string
  kind: DocumentKind
  status: DocumentStatus
  /** Size in bytes — formatted for display at the UI layer. */
  sizeBytes: number
  /** ISO timestamp of upload. */
  uploadedAt: string
  /** Optional extracted summary — shown in the detail modal. */
  summary?: string
  /** Number of graph nodes this document contributed (0 while processing). */
  graphNodeCount?: number
  /** Present only when status === 'failed'. */
  errorMessage?: string
}

/** Display strings for statuses — single source, badges render from this. */
export const DOCUMENT_STATUS_LABELS: Record<DocumentStatus, string> = {
  processing: 'Processing',
  ready: 'Ready',
  failed: 'Failed',
}

export const DOCUMENT_KIND_LABELS: Record<DocumentKind, string> = {
  pdf: 'PDF',
  markdown: 'Markdown',
  text: 'Text',
  code: 'Code',
  data: 'Data',
  other: 'Other',
}
