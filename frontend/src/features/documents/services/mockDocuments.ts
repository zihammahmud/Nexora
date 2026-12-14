/**
 * TEMPORARY — deterministic mock document list.
 *
 * DELETE when the real Documents API lands; DocumentsPage calls
 * listDocuments() in one place, so swapping the implementation is a
 * one-line change.
 */
import type { DocumentItem, DocumentKind, DocumentStatus } from '../types/document.types'

const now = Date.now()
const hour = 3_600_000
const day = 24 * hour

function doc(
  id: string,
  name: string,
  kind: DocumentKind,
  status: DocumentStatus,
  sizeBytes: number,
  uploadedAt: string,
  extra?: Partial<DocumentItem>,
): DocumentItem {
  return { id, name, kind, status, sizeBytes, uploadedAt, ...extra }
}

export function listDocuments(): DocumentItem[] {
  return [
    doc('doc-1', 'Q3 Market Research Report.pdf', 'pdf', 'ready', 2_410_000,
      new Date(now - 2 * day).toISOString(), {
        summary: 'Survey of 412 users on semantic search expectations; identifies retrieval quality as the top adoption blocker.',
        graphNodeCount: 34,
      }),
    doc('doc-2', 'Onboarding Flow Notes.md', 'markdown', 'ready', 18_400,
      new Date(now - day).toISOString(), {
        summary: 'Step-by-step notes on the current onboarding funnel with friction points annotated per step.',
        graphNodeCount: 12,
      }),
    doc('doc-3', 'Competitor Analysis 2026.pdf', 'pdf', 'processing', 5_800_000,
      new Date(now - 6 * hour).toISOString()),
    doc('doc-4', 'embedding-pipeline.ts', 'code', 'ready', 42_300,
      new Date(now - 20 * hour).toISOString(), {
        summary: 'Reference implementation of the chunk → embed → upsert pipeline with retry and batching logic.',
        graphNodeCount: 8,
      }),
    doc('doc-5', 'User Interview Transcripts.txt', 'text', 'failed', 640_000,
      new Date(now - 4 * day).toISOString(), {
        errorMessage: 'Text encoding could not be detected (likely binary or corrupted export).',
      }),
    doc('doc-6', 'knowledge-base-export.json', 'data', 'ready', 1_120_000,
      new Date(now - 12 * day).toISOString(), {
        summary: 'Structured export of legacy wiki pages; ingested 210 entities and 145 concepts.',
        graphNodeCount: 355,
      }),
  ]
}
