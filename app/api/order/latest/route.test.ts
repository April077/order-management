// app/api/order-status/route.test.ts
import { orderRepo } from '@/lib/repositories/orderRepo'
import { GET } from './route'
import { db } from '@/lib/db'

describe('GET /api/order-status (in-memory)', () => {
  beforeEach(() => {
    db.orders = [] // reset orders
  })

  it('returns 404 when no orders exist', async () => {
    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(404)
    expect(data.message).toBe('No orders yet')
  })

  it('returns PREPARING for new orders (< 8 seconds)', async () => {
    const fiveSecondsAgo = new Date(Date.now() - 5000)
    createOrder('PREPARING', fiveSecondsAgo)

    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.status).toBe('PREPARING')
  })

  it('returns OUT_FOR_DELIVERY for orders 8-30 seconds old', async () => {
    const fifteenSecondsAgo = new Date(Date.now() - 15000)
    createOrder('PREPARING', fifteenSecondsAgo)

    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.status).toBe('OUT_FOR_DELIVERY')
  })

  it('returns DELIVERED for orders 30+ seconds old', async () => {
    const thirtyFiveSecondsAgo = new Date(Date.now() - 35000)
    createOrder('OUT_FOR_DELIVERY', thirtyFiveSecondsAgo)

    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.status).toBe('DELIVERED')
  })

  it('does not update if status unchanged', async () => {
    const fiveSecondsAgo = new Date(Date.now() - 5000)
    const order = createOrder('PREPARING', fiveSecondsAgo)

    const response = await GET()
    const data = await response.json()

    // status should remain PREPARING
    expect(data.status).toBe('PREPARING')
    expect(order.status).toBe('PREPARING')
  })

  it('returns 500 on simulated repo error', async () => {
    // Temporarily override orderRepo.getLatest to throw
    const originalGetLatest = orderRepo.getLatest
    orderRepo.getLatest = () => { throw new Error('Simulated Error') }

    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(500)
    expect(data.message).toBe('Failed to fetch order')

    // Restore
    orderRepo.getLatest = originalGetLatest
  })
})

// Helper function to create orders
function createOrder(status: 'PREPARING' | 'OUT_FOR_DELIVERY' | 'DELIVERED', createdAt: Date) {
  const order = orderRepo.create({
    customerName: 'Test',
    customerPhone: '1234567890',
    customerAddress: '123 Test St',
    items: [{ id: '123e4567-e89b-12d3-a456-426614174000' }],
  })
  order.status = status
  order.createdAt = createdAt
  return order
}
