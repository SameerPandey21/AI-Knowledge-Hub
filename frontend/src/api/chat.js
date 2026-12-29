import { readStoredBusinesses, readStoredDocuments } from './auth'
import apiClient, { isMockApi } from './client'
import { simulateDelay } from './mockData'

function computeMockAnswer(question, businessSlug = null) {
  const normalizedQuestion = question.toLowerCase()
  const words = normalizedQuestion.split(/\W+/).filter((word) => word.length > 2)
  const businesses = readStoredBusinesses()
  const documents = readStoredDocuments()

  const searchableDocs = documents.filter((doc) => {
    if (businessSlug) {
      return doc.businessSlug === businessSlug
    }

    const parentBusiness = businesses.find((biz) => biz.id === doc.businessId)
    return parentBusiness?.visibility === 'public' && doc.visibility === 'public'
  })

  const scoredDocs = searchableDocs
    .map((doc) => {
      const keywords = Array.isArray(doc.keywords)
        ? doc.keywords
        : `${doc.title} ${doc.snippet || ''}`.toLowerCase().split(/\W+/)

      const matchCount = words.reduce((total, word) => {
        const keywordHit = keywords.some((keyword) => keyword.includes(word) || word.includes(keyword))
        const titleHit = doc.title.toLowerCase().includes(word)
        const snippetHit = (doc.snippet || '').toLowerCase().includes(word)
        return total + (keywordHit || titleHit || snippetHit ? 1 : 0)
      }, 0)

      return { doc, matchCount }
    })
    .filter((entry) => entry.matchCount > 0)
    .sort((first, second) => second.matchCount - first.matchCount)
    .slice(0, 3)

  if (scoredDocs.length === 0) {
    const scopeLabel = businessSlug
      ? `the knowledge base for "${businessSlug}"`
      : 'any public business knowledge base'

    return {
      answer: `I couldn't find an exact match in ${scopeLabel} yet. Try asking about Acme Cafe hours, delivery, or Swift Gadgets warranty — or upload a document in your dashboard.`,
      sources: [],
      mode: businessSlug ? 'business' : 'universal',
    }
  }

  const topDoc = scoredDocs[0].doc
  const answer = `Based on ${topDoc.businessName}'s "${topDoc.title}": ${topDoc.snippet}`

  const sources = scoredDocs.map(({ doc, matchCount }) => ({
    id: doc.id,
    title: doc.title,
    fileName: doc.fileName,
    businessName: doc.businessName,
    businessSlug: doc.businessSlug,
    snippet: doc.snippet,
    relevance: Math.min(98, 72 + matchCount * 8),
  }))

  return {
    answer,
    sources,
    mode: businessSlug ? 'business' : 'universal',
  }
}

export async function fetchPublicBusinesses() {
  if (!isMockApi) {
    const response = await apiClient.get('/businesses/public')
    return response.data
  }

  await simulateDelay(250)
  return readStoredBusinesses().filter((biz) => biz.visibility === 'public')
}

export async function fetchBusinessBySlug(businessSlug) {
  if (!isMockApi) {
    const response = await apiClient.get(`/businesses/${businessSlug}`)
    return response.data
  }

  await simulateDelay(250)
  const business = readStoredBusinesses().find((biz) => biz.slug === businessSlug)

  if (!business) {
    throw { message: 'Business not found.', status: 404, data: null }
  }

  const docCount = readStoredDocuments().filter((doc) => doc.businessSlug === businessSlug).length
  return { ...business, docCount }
}

export async function sendUniversalMessage(question) {
  if (!isMockApi) {
    const response = await apiClient.post('/chat/universal', { question })
    return response.data
  }

  await simulateDelay(650)
  return computeMockAnswer(question, null)
}

export async function sendBusinessMessage(businessSlug, question) {
  if (!isMockApi) {
    const response = await apiClient.post(`/chat/${businessSlug}`, { question })
    return response.data
  }

  await simulateDelay(600)
  return computeMockAnswer(question, businessSlug)
}
