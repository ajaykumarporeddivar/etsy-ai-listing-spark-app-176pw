import { MOCK_LISTING_REQUESTS, DEMO_USER } from '@/lib/data'
import { ListingRequest } from '@/lib/types'
import { NextRequest } from 'next/server'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export async function GET(): Promise<Response> {
  console.log(JSON.stringify({ route: '/api/data', method: 'GET', ts: Date.now() }))
  try {
    const totalListingRequests = MOCK_LISTING_REQUESTS.length
    const pendingSparkRequests = MOCK_LISTING_REQUESTS.filter(
      (r) => r.status === 'Pending Spark'
    ).length
    const reviewNeededRequests = MOCK_LISTING_REQUESTS.filter(
      (r) => r.status === 'Review Needed'
    ).length

    return Response.json(
      {
        ok: true,
        data: {
          listingRequests: MOCK_LISTING_REQUESTS,
          demoUser: DEMO_USER,
          stats: {
            totalListingRequests,
            pendingSparkRequests,
            reviewNeededRequests,
            mockDataVersion: '1.0',
          },
        },
        total: MOCK_LISTING_REQUESTS.length,
        ts: Date.now(),
      },
      { headers: CORS_HEADERS }
    )
  } catch (e: unknown) {
    console.error(JSON.stringify({ route: '/api/data', error: String(e), ts: Date.now() }))
    return Response.json({ ok: false, error: String(e) }, { status: 500, headers: CORS_HEADERS })
  }
}

export async function POST(req: NextRequest): Promise<Response> {
  console.log(JSON.stringify({ route: '/api/data', method: 'POST', ts: Date.now() }))
  try {
    const body = await req.json()
    return Response.json(
      { ok: true, message: 'Demo mode — data not persisted', received: body, ts: Date.now() },
      { headers: CORS_HEADERS }
    )
  } catch (e: unknown) {
    console.error(JSON.stringify({ route: '/api/data', error: String(e), ts: Date.now() }))
    return Response.json({ ok: false, error: String(e) }, { status: 500, headers: CORS_HEADERS })
  }
}

export async function OPTIONS(): Promise<Response> {
  console.log(JSON.stringify({ route: '/api/data', method: 'OPTIONS', ts: Date.now() }))
  return new Response(null, { status: 200, headers: CORS_HEADERS })
}