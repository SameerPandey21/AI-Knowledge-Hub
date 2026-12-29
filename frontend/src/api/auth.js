import { slugify } from '../utils/format'
import apiClient, {
  isMockApi,
  TOKEN_STORAGE_KEY,
  USER_STORAGE_KEY,
} from './client'
import { mockBusinesses, mockDocuments, mockOwner, simulateDelay } from './mockData'

const BUSINESSES_STORAGE_KEY = 'ai_hub_mock_businesses'
const DOCUMENTS_STORAGE_KEY = 'ai_hub_mock_documents'

export function readStoredBusinesses() {
  const raw = localStorage.getItem(BUSINESSES_STORAGE_KEY)

  if (!raw) {
    return [...mockBusinesses]
  }

  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...mockBusinesses]
  } catch {
    return [...mockBusinesses]
  }
}

export function writeStoredBusinesses(businesses) {
  localStorage.setItem(BUSINESSES_STORAGE_KEY, JSON.stringify(businesses))
}

export function readStoredDocuments() {
  const raw = localStorage.getItem(DOCUMENTS_STORAGE_KEY)

  if (!raw) {
    return [...mockDocuments]
  }

  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : [...mockDocuments]
  } catch {
    return [...mockDocuments]
  }
}

export function writeStoredDocuments(documents) {
  localStorage.setItem(DOCUMENTS_STORAGE_KEY, JSON.stringify(documents))
}

export async function loginRequest({ email, password }) {
  if (!isMockApi) {
    const response = await apiClient.post('/auth/login', { email, password })
    return response.data
  }

  await simulateDelay(500)

  if (!email.trim() || password.length < 6) {
    throw { message: 'Invalid email or password.', status: 401, data: null }
  }

  const businesses = readStoredBusinesses()
  const matchedBusiness =
    businesses.find((biz) => biz.ownerEmail.toLowerCase() === email.trim().toLowerCase()) ||
    businesses.find((biz) => biz.id === mockOwner.businessId) ||
    businesses[0]

  const user = {
    id: mockOwner.id,
    name: email.trim().toLowerCase() === mockOwner.email ? mockOwner.name : email.split('@')[0],
    email: email.trim().toLowerCase(),
    businessId: matchedBusiness.id,
    businessName: matchedBusiness.name,
    businessSlug: matchedBusiness.slug,
    visibility: matchedBusiness.visibility,
  }

  return {
    token: `mock-token-${Date.now()}`,
    user,
  }
}

export async function registerRequest({ name, businessName, email, password, visibility = 'public' }) {
  if (!isMockApi) {
    const response = await apiClient.post('/auth/register', {
      name,
      businessName,
      email,
      password,
      visibility,
    })
    return response.data
  }

  await simulateDelay(600)

  const businesses = readStoredBusinesses()
  const baseSlug = slugify(businessName) || `business-${Date.now()}`
  const existingSlugCount = businesses.filter((biz) => biz.slug.startsWith(baseSlug)).length
  const finalSlug = existingSlugCount > 0 ? `${baseSlug}-${existingSlugCount + 1}` : baseSlug

  const newBusiness = {
    id: `biz-${Date.now()}`,
    name: businessName.trim(),
    slug: finalSlug,
    category: 'General',
    description: `AI knowledge base for ${businessName.trim()}.`,
    visibility,
    ownerEmail: email.trim().toLowerCase(),
  }

  writeStoredBusinesses([newBusiness, ...businesses])

  const user = {
    id: `owner-${Date.now()}`,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    businessId: newBusiness.id,
    businessName: newBusiness.name,
    businessSlug: newBusiness.slug,
    visibility: newBusiness.visibility,
  }

  return {
    token: `mock-token-${Date.now()}`,
    user,
  }
}

export function clearAuthStorage() {
  localStorage.removeItem(TOKEN_STORAGE_KEY)
  localStorage.removeItem(USER_STORAGE_KEY)
}
