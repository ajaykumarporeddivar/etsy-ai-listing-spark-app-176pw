import { MOCK_LISTING_REQUESTS } from '@/lib/data'
import { ListingRequest } from '@/lib/types'
import { NextRequest } from 'next/server'

export async function GET(req: NextRequest): Promise<Response> {
  console.log(JSON.stringify({ route: '/api/search', method: 'GET', ts: Date.now() }))
  try {
    const { searchParams } = req.nextUrl
    const query = searchParams.get('q') || ''
    const type = searchParams.get('type') || 'listingRequest' // Default to listingRequest

    let results: ListingRequest[] = []

    if (!query) {
      // If query is empty, return first 5 items
      results = MOCK_LISTING_REQUESTS.slice(0, 5)
    } else {
      const lowerQuery = query.toLowerCase()
      // Only search listing requests for now, as it's the primary entity
      if (type === 'listingRequest') {
        results = MOCK_LISTING_REQUESTS.filter((item) => {
          const nameMatch = item.productName.toLowerCase().includes(lowerQuery)
          const keywordMatch = item.targetKeywords.some((keyword) =>
            keyword.toLowerCase().includes(lowerQuery)
          )
          const sourceMaterialMatch = item.sourceMaterial.toLowerCase().includes(lowerQuery);
          return nameMatch || keywordMatch || sourceMaterialMatch
        })
      }
    }

    // Max 20 results
    const limitedResults = results.slice(0, 20)

    return Response.json({
      ok: true,
      data: {
        results: limitedResults,
        total: limitedResults.length,
        query: query,
        type: type,
      },
      ts: Date.now(),
    })
  } catch (e: unknown) {
    console.error(JSON.stringify({ route: '/api/search', error: String(e), ts: Date.now() }))
    return Response.json({ ok: false, error: String(e) }, { status: 500 })
  }
}