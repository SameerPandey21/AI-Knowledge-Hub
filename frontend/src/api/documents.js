import { formatFileSize } from '../utils/format'
import {
  readStoredBusinesses,
  readStoredDocuments,
  writeStoredBusinesses,
  writeStoredDocuments,
} from './auth'
import apiClient, { isMockApi } from './client'
import { simulateDelay } from './mockData'

export async function fetchBusinessDocuments(businessId) {
  if (!isMockApi) {
    const response = await apiClient.get('/documents')
    return response.data
  }

  await simulateDelay(350)
  return readStoredDocuments().filter((doc) => doc.businessId === businessId)
}

export async function uploadDocument({
  businessId,
  businessSlug,
  businessName,
  title,
  file,
  visibility,
  summaryText,
}) {
  if (!isMockApi) {
    const formData = new FormData()
    formData.append('title', title)
    formData.append('visibility', visibility)
    if (file) {
      formData.append('file', file)
    }

    const response = await apiClient.post('/documents', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  }

  await simulateDelay(650)

  const fileName = file?.name || `${title.toLowerCase().replace(/\s+/g, '-')}.txt`
  const fileExtension = fileName.split('.').pop()?.toUpperCase() || 'DOC'
  const snippet =
    summaryText?.trim() ||
    `${title.trim()} uploaded for ${businessName}. Ask questions related to this document in chat.`

  const keywords = `${title} ${businessName} ${snippet}`
    .toLowerCase()
    .split(/\W+/)
    .filter((word) => word.length > 2)

  const newDocument = {
    id: `doc-${Date.now()}`,
    businessId,
    businessSlug,
    businessName,
    title: title.trim(),
    fileName,
    fileType: fileExtension === 'MD' ? 'FAQ' : fileExtension,
    fileSize: file ? formatFileSize(file.size) : '42 KB',
    visibility,
    status: 'indexed',
    uploadedAt: new Date().toISOString(),
    snippet,
    keywords,
  }

  const allDocuments = readStoredDocuments()
  writeStoredDocuments([newDocument, ...allDocuments])
  return newDocument
}

export async function updateDocumentVisibility(documentId, visibility) {
  if (!isMockApi) {
    const response = await apiClient.patch(`/documents/${documentId}`, { visibility })
    return response.data
  }

  await simulateDelay(250)
  const allDocuments = readStoredDocuments()
  let updatedDoc = null

  const nextDocuments = allDocuments.map((doc) => {
    if (doc.id !== documentId) {
      return doc
    }

    updatedDoc = { ...doc, visibility }
    return updatedDoc
  })

  writeStoredDocuments(nextDocuments)
  return updatedDoc
}

export async function deleteDocument(documentId) {
  if (!isMockApi) {
    await apiClient.delete(`/documents/${documentId}`)
    return { deleted: true }
  }

  await simulateDelay(250)
  const nextDocuments = readStoredDocuments().filter((doc) => doc.id !== documentId)
  writeStoredDocuments(nextDocuments)
  return { deleted: true }
}

export async function updateBusinessSettings(businessId, updates) {
  if (!isMockApi) {
    const response = await apiClient.patch(`/businesses/${businessId}`, updates)
    return response.data
  }

  await simulateDelay(350)
  const businesses = readStoredBusinesses()
  let updatedBusiness = null

  const nextBusinesses = businesses.map((biz) => {
    if (biz.id !== businessId) {
      return biz
    }

    updatedBusiness = { ...biz, ...updates }
    return updatedBusiness
  })

  writeStoredBusinesses(nextBusinesses)
  return updatedBusiness
}
