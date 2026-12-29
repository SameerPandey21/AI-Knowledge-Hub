export function simulateDelay(durationMs = 450) {
  return new Promise((resolve) => {
    setTimeout(resolve, durationMs)
  })
}

export const mockBusinesses = [
  {
    id: 'biz-acme-cafe',
    name: 'Acme Cafe',
    slug: 'acme-cafe',
    category: 'Food & Beverage',
    description: 'Artisan coffee, breakfast bowls, and bakery items in Mumbai.',
    visibility: 'public',
    ownerEmail: 'demo@acmecafe.com',
  },
  {
    id: 'biz-swift-gadgets',
    name: 'Swift Gadgets',
    slug: 'swift-gadgets',
    category: 'Electronics',
    description: 'Accessories, audio gear, and 1-year warranty support.',
    visibility: 'public',
    ownerEmail: 'support@swiftgadgets.in',
  },
  {
    id: 'biz-medcare-clinic',
    name: 'MedCare Dental Clinic',
    slug: 'medcare-clinic',
    category: 'Healthcare',
    description: 'Private clinic handbook and patient booking instructions.',
    visibility: 'private',
    ownerEmail: 'admin@medcareclinic.in',
  },
]

export const mockDocuments = [
  {
    id: 'doc-101',
    businessId: 'biz-acme-cafe',
    businessSlug: 'acme-cafe',
    businessName: 'Acme Cafe',
    title: 'Menu & Allergen Guide',
    fileName: 'acme-menu-2026.pdf',
    fileType: 'PDF',
    fileSize: '1.8 MB',
    visibility: 'public',
    status: 'indexed',
    uploadedAt: '2026-12-20T09:15:00Z',
    snippet: 'Open daily 8 AM to 11 PM. Oat milk, almond milk, and gluten-free sourdough are available on request.',
    keywords: ['menu', 'coffee', 'milk', 'oat', 'vegan', 'gluten', 'open', 'hours', 'timing', 'acme', 'cafe'],
  },
  {
    id: 'doc-102',
    businessId: 'biz-acme-cafe',
    businessSlug: 'acme-cafe',
    businessName: 'Acme Cafe',
    title: 'Catering & Delivery FAQ',
    fileName: 'catering-faq.md',
    fileType: 'FAQ',
    fileSize: '124 KB',
    visibility: 'public',
    status: 'indexed',
    uploadedAt: '2026-12-23T14:30:00Z',
    snippet: 'Orders above Rs. 500 get free delivery within 5 km. Event catering requires 48 hours advance notice.',
    keywords: ['delivery', 'catering', 'order', 'free', 'shipping', 'event', 'acme', 'cafe'],
  },
  {
    id: 'doc-103',
    businessId: 'biz-acme-cafe',
    businessSlug: 'acme-cafe',
    businessName: 'Acme Cafe',
    title: 'Internal Barista SOP',
    fileName: 'barista-sop-internal.pdf',
    fileType: 'PDF',
    fileSize: '940 KB',
    visibility: 'private',
    status: 'indexed',
    uploadedAt: '2026-12-26T11:00:00Z',
    snippet: 'Espresso grinder calibration happens every morning at 7:30 AM before opening.',
    keywords: ['barista', 'sop', 'internal', 'calibration', 'staff', 'grinder'],
  },
  {
    id: 'doc-201',
    businessId: 'biz-swift-gadgets',
    businessSlug: 'swift-gadgets',
    businessName: 'Swift Gadgets',
    title: 'Warranty & Return Policy',
    fileName: 'warranty-policy.pdf',
    fileType: 'PDF',
    fileSize: '680 KB',
    visibility: 'public',
    status: 'indexed',
    uploadedAt: '2026-12-18T16:45:00Z',
    snippet: 'All Swift Gadgets products include a 12-month warranty and a 7-day no-questions-asked return window.',
    keywords: ['warranty', 'return', 'refund', 'replace', 'broken', 'swift', 'gadgets', 'headphone', 'charger'],
  },
  {
    id: 'doc-301',
    businessId: 'biz-medcare-clinic',
    businessSlug: 'medcare-clinic',
    businessName: 'MedCare Dental Clinic',
    title: 'Appointment & Consultation Guide',
    fileName: 'patient-guide.pdf',
    fileType: 'PDF',
    fileSize: '510 KB',
    visibility: 'private',
    status: 'indexed',
    uploadedAt: '2026-12-22T10:10:00Z',
    snippet: 'Consultations run Monday to Saturday, 10 AM to 7 PM. Bring your previous X-rays for root canal visits.',
    keywords: ['appointment', 'clinic', 'dental', 'hours', 'timing', 'x-ray', 'medcare', 'doctor'],
  },
]

export const mockOwner = {
  id: 'owner-1',
  name: 'Faizan Khan',
  email: 'demo@acmecafe.com',
  businessId: 'biz-acme-cafe',
  businessName: 'Acme Cafe',
  businessSlug: 'acme-cafe',
  visibility: 'public',
}

export function buildMockChatResponse(question, businessSlug = null) {
  const normalizedQuestion = question.toLowerCase()
  const words = normalizedQuestion.split(/\W+/).filter((word) => word.length > 2)

  const searchableDocs = mockDocuments.filter((doc) => {
    if (businessSlug) {
      return doc.businessSlug === businessSlug
    }

    const parentBusiness = mockBusinesses.find((biz) => biz.id === doc.businessId)
    return parentBusiness?.visibility === 'public' && doc.visibility === 'public'
  })

  const scoredDocs = searchableDocs
    .map((doc) => {
      const matchCount = words.reduce((total, word) => {
        const keywordHit = doc.keywords.some((keyword) => keyword.includes(word) || word.includes(keyword))
        const titleHit = doc.title.toLowerCase().includes(word)
        return total + (keywordHit || titleHit ? 1 : 0)
      }, 0)

      return { doc, matchCount }
    })
    .filter((entry) => entry.matchCount > 0)
    .sort((first, second) => second.matchCount - first.matchCount)
    .slice(0, 2)

  if (scoredDocs.length === 0) {
    const scopeText = businessSlug
      ? `the knowledge base for ${businessSlug}`
      : 'any public business knowledge base'

    return {
      answer: `I could not find an exact answer in ${scopeText} yet. Try asking about menu hours, delivery, warranty returns, or upload a relevant document in the dashboard.`,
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
