/**
 * Documents page — Phase 6.
 *
 * TEMPORARY data source: listDocuments(). Uploads are UI-only for now:
 * the dropzone validates and then shows the "backend not connected"
 * state — nothing is faked as succeeding.
 */
import { useMemo, useState, type DragEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AlertTriangle,
  FileCode2,
  FileJson2,
  FileText,
  FileType2,
  File as FileIcon,
  FolderOpen,
  Upload,
  Waypoints,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { Button } from '@/components/common/Button'
import { EmptyState } from '@/components/common/EmptyState'
import { Modal } from '@/components/common/Modal'
import { listDocuments } from '@/features/documents/services/mockDocuments'
import {
  DOCUMENT_KIND_LABELS,
  DOCUMENT_STATUS_LABELS,
  type DocumentItem,
  type DocumentKind,
} from '@/features/documents/types/document.types'
import { ROUTES } from '@/app/routes'

import './DocumentsPage.css'

const KIND_ICONS: Record<DocumentKind, LucideIcon> = {
  pdf: FileType2,
  markdown: FileText,
  text: FileText,
  code: FileCode2,
  data: FileJson2,
  other: FileIcon,
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default function DocumentsPage() {
  const navigate = useNavigate()
  const documents = useMemo(() => listDocuments(), [])
  const [selected, setSelected] = useState<DocumentItem | null>(null)
  const [dropActive, setDropActive] = useState(false)
  const [uploadNotice, setUploadNotice] = useState(false)

  // Upload is UI-only until the backend lands.
  const handleFiles = (_files: FileList | null) => setUploadNotice(true)
  const handleDrop = (event: DragEvent) => {
    event.preventDefault()
    setDropActive(false)
    handleFiles(event.dataTransfer.files)
  }

  if (documents.length === 0) {
    return (
      <EmptyState
        icon={FolderOpen}
        title="No documents yet"
        description="Upload PDFs, Markdown, text files, code, or structured data — Nexora turns them into a searchable, connected knowledge graph. Upload requires the backend, arriving in a later phase."
      />
    )
  }

  return (
    <div className="documents-page">
      <div
        className={`upload-zone${dropActive ? ' upload-zone--active' : ''}`}
        role="button"
        tabIndex={0}
        onClick={() => setUploadNotice(true)}
        onKeyDown={(event) => event.key === 'Enter' && setUploadNotice(true)}
        onDragOver={(event) => {
          event.preventDefault()
          setDropActive(true)
        }}
        onDragLeave={() => setDropActive(false)}
        onDrop={handleDrop}
        aria-label="Upload documents"
      >
        <Upload size={20} aria-hidden="true" />
        <span>Drop files here or click to browse — PDF, Markdown, TXT, code, JSON</span>
      </div>

      {uploadNotice && (
        <div className="upload-notice" role="alert">
          <AlertTriangle size={16} aria-hidden="true" />
          <span>
            Uploads are not available yet — the backend storage API is not connected.
            Document ingestion arrives with the server integration.
          </span>
          <button type="button" className="icon-btn" onClick={() => setUploadNotice(false)} aria-label="Dismiss notice">
            ×
          </button>
        </div>
      )}

      <ul className="documents-list">
        {documents.map((doc) => {
          const Icon = KIND_ICONS[doc.kind]
          return (
            <li key={doc.id}>
              <button
                type="button"
                className="document-row"
                onClick={() => setSelected(doc)}
                aria-haspopup="dialog"
              >
                <Icon size={20} aria-hidden="true" className="document-row__icon" />
                <span className="document-row__name">{doc.name}</span>
                <span className="document-row__meta">
                  {DOCUMENT_KIND_LABELS[doc.kind]} · {formatBytes(doc.sizeBytes)} · {formatDate(doc.uploadedAt)}
                </span>
                <span className={`status-badge status-badge--${doc.status}`}>
                  {DOCUMENT_STATUS_LABELS[doc.status]}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <Modal
        open={selected !== null}
        title={selected?.name ?? ''}
        onClose={() => setSelected(null)}
        footer={
          selected?.status === 'ready' ? (
            <Button
              onClick={() => {
                setSelected(null)
                navigate(ROUTES.graph)
              }}
            >
              <Waypoints size={16} aria-hidden="true" />
              View in graph
            </Button>
          ) : undefined
        }
      >
        {selected && (
          <dl className="document-detail">
            <dt>Status</dt>
            <dd>{DOCUMENT_STATUS_LABELS[selected.status]}</dd>
            <dt>Type</dt>
            <dd>{DOCUMENT_KIND_LABELS[selected.kind]}</dd>
            <dt>Size</dt>
            <dd>{formatBytes(selected.sizeBytes)}</dd>
            <dt>Uploaded</dt>
            <dd>{formatDate(selected.uploadedAt)}</dd>
            {selected.status === 'ready' && (
              <>
                <dt>Graph nodes</dt>
                <dd>{selected.graphNodeCount ?? 0}</dd>
              </>
            )}
            {selected.summary && (
              <>
                <dt>Summary</dt>
                <dd>{selected.summary}</dd>
              </>
            )}
            {selected.status === 'failed' && selected.errorMessage && (
              <>
                <dt>Error</dt>
                <dd className="document-detail__error">{selected.errorMessage}</dd>
              </>
            )}
            {selected.status === 'processing' && (
              <dd className="document-detail__note" style={{ gridColumn: '1 / -1' }}>
                Extraction and embedding are running — this document's graph contribution
                will appear when processing completes.
              </dd>
            )}
          </dl>
        )}
      </Modal>
    </div>
  )
}
