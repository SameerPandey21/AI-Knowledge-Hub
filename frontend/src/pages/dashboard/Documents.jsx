import { CheckCircle2, FileText, Globe, Lock, Trash2, UploadCloud } from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  deleteDocument,
  fetchBusinessDocuments,
  updateDocumentVisibility,
  uploadDocument,
} from '../../api/documents'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import VisibilityToggle from '../../components/dashboard/VisibilityToggle'
import { useAuth } from '../../hooks/useAuth'
import { formatDate } from '../../utils/format'

function Documents() {
  const { user } = useAuth()
  const [documents, setDocuments] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [title, setTitle] = useState('')
  const [summaryText, setSummaryText] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [visibility, setVisibility] = useState(user?.visibility || 'public')
  const [isUploading, setIsUploading] = useState(false)
  const [formError, setFormError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [busyDocId, setBusyDocId] = useState(null)

  useEffect(() => {
    let active = true

    fetchBusinessDocuments(user.businessId)
      .then((list) => {
        if (active) {
          setDocuments(list)
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [user.businessId])

  const publicCount = documents.filter((doc) => doc.visibility === 'public').length
  const privateCount = documents.length - publicCount

  async function handleUpload(event) {
    event.preventDefault()

    if (!title.trim()) {
      setFormError('Please enter a document title.')
      return
    }

    setFormError('')
    setSuccessMessage('')
    setIsUploading(true)

    try {
      const created = await uploadDocument({
        businessId: user.businessId,
        businessSlug: user.businessSlug,
        businessName: user.businessName,
        title,
        file: selectedFile,
        visibility,
        summaryText,
      })

      setDocuments((current) => [created, ...current])
      setTitle('')
      setSummaryText('')
      setSelectedFile(null)
      setSuccessMessage(`"${created.title}" uploaded and indexed.`)
    } catch (error) {
      setFormError(error.message || 'Upload failed. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  async function handleToggleVisibility(documentId, nextVisibility) {
    setBusyDocId(documentId)

    try {
      const updated = await updateDocumentVisibility(documentId, nextVisibility)
      if (updated) {
        setDocuments((current) =>
          current.map((doc) => (doc.id === documentId ? updated : doc)),
        )
      }
    } finally {
      setBusyDocId(null)
    }
  }

  async function handleDelete(documentId) {
    setBusyDocId(documentId)

    try {
      await deleteDocument(documentId)
      setDocuments((current) => current.filter((doc) => doc.id !== documentId))
    } finally {
      setBusyDocId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Knowledge Base Documents</h1>
        <p className="mt-1 text-sm text-slate-600">
          Upload PDFs or FAQs and choose which items appear in Universal AI Chat.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Total documents', value: documents.length, icon: FileText, color: 'text-indigo-600 bg-indigo-50' },
          { label: 'Public (Universal Chat)', value: publicCount, icon: Globe, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Private (Direct Link only)', value: privateCount, icon: Lock, color: 'text-amber-600 bg-amber-50' },
        ].map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            </div>
          )
        })}
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <UploadCloud className="h-5 w-5 text-indigo-600" />
          <h2 className="text-base font-semibold text-slate-900">Upload new document or FAQ</h2>
        </div>

        <form onSubmit={handleUpload} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Document title"
              name="title"
              placeholder="e.g. Refund Policy 2026"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value)
                setFormError('')
              }}
              error={formError}
            />

            <div>
              <label
                htmlFor="doc-file"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                File (PDF, TXT, MD)
              </label>
              <input
                id="doc-file"
                type="file"
                accept=".pdf,.txt,.md,.doc,.docx"
                onChange={(event) => setSelectedFile(event.target.files?.[0] || null)}
                className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-indigo-50 file:px-3 file:py-1 file:text-xs file:font-medium file:text-indigo-700 hover:file:bg-indigo-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="summary-text"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Quick summary / FAQ text (optional — used immediately in mock chat)
            </label>
            <textarea
              id="summary-text"
              rows={2}
              value={summaryText}
              onChange={(event) => setSummaryText(event.target.value)}
              placeholder="e.g. Full refunds are issued within 5 business days for unopened items."
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-600">Visibility:</span>
              <VisibilityToggle visibility={visibility} onToggle={setVisibility} />
            </div>

            <Button type="submit" loading={isUploading}>
              <UploadCloud className="h-4 w-4" />
              Upload & Index
            </Button>
          </div>

          {successMessage && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {successMessage}
            </div>
          )}
        </form>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-900">Uploaded documents</h2>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="h-7 w-7 animate-spin rounded-full border-3 border-indigo-600 border-t-transparent" />
          </div>
        ) : documents.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <FileText className="mx-auto h-9 w-9 text-slate-300" />
            <p className="mt-2 text-sm font-medium text-slate-700">No documents yet</p>
            <p className="mt-1 text-xs text-slate-500">
              Upload your first PDF or FAQ above to start answering customer questions.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xs font-bold text-slate-600">
                    {doc.fileType}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{doc.title}</p>
                    <p className="truncate text-xs text-slate-500">
                      {doc.fileName} · {doc.fileSize} · Uploaded {formatDate(doc.uploadedAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 sm:shrink-0">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium capitalize text-slate-600">
                    {doc.status}
                  </span>
                  <VisibilityToggle
                    visibility={doc.visibility}
                    disabled={busyDocId === doc.id}
                    onToggle={(next) => handleToggleVisibility(doc.id, next)}
                  />
                  <button
                    type="button"
                    disabled={busyDocId === doc.id}
                    onClick={() => handleDelete(doc.id)}
                    aria-label={`Delete ${doc.title}`}
                    className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Documents
