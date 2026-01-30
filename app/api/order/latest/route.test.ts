// app/api/order-status/route.test.ts
import { GET } from './route'
import { prisma } from '@/lib/prisma'

jest.mock('@/lib/prisma', () => ({
  prisma: {
    order: {
      findFirst: jest.fn(),
      update: jest.fn(),
    },
  },
}))

const mockFindFirst = prisma.order.findFirst as jest.MockedFunction<typeof prisma.order.findFirst>
const mockUpdate = prisma.order.update as jest.MockedFunction<typeof prisma.order.update>

describe('GET /api/order-status', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('returns 404 when no orders exist', async () => {
    mockFindFirst.mockResolvedValue(null)

    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(404)
    expect(data.message).toBe('No orders yet')
  })

  it('returns PREPARING for new orders (< 8 seconds)', async () => {
    const now = new Date()
    const fiveSecondsAgo = new Date(now.getTime() - 5000)

    mockFindFirst.mockResolvedValue({
      id: 'order-1',
      status: 'PENDING',
      createdAt: fiveSecondsAgo,
    } as any)

    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.status).toBe('PREPARING')
  })

  it('returns OUT_FOR_DELIVERY for orders 8-30 seconds old', async () => {
    const now = new Date()
    const fifteenSecondsAgo = new Date(now.getTime() - 15000)

    mockFindFirst.mockResolvedValue({
      id: 'order-2',
      status: 'PREPARING',
      createdAt: fifteenSecondsAgo,
    } as any)

    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.status).toBe('OUT_FOR_DELIVERY')
  })

  it('returns DELIVERED for orders 30+ seconds old', async () => {
    const now = new Date()
    const thirtyFiveSecondsAgo = new Date(now.getTime() - 35000)

    mockFindFirst.mockResolvedValue({
      id: 'order-3',
      status: 'OUT_FOR_DELIVERY',
      createdAt: thirtyFiveSecondsAgo,
    } as any)

    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.status).toBe('DELIVERED')
  })

  it('does not update if status unchanged', async () => {
    const now = new Date()
    const fiveSecondsAgo = new Date(now.getTime() - 5000)

    mockFindFirst.mockResolvedValue({
      id: 'order-4',
      status: 'PREPARING',
      createdAt: fiveSecondsAgo,
    } as any)

    await GET()

    expect(mockUpdate).not.toHaveBeenCalled()
  })

  it('returns 500 on database error', async () => {
    mockFindFirst.mockRejectedValue(new Error('DB Error'))

    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(500)
    expect(data.message).toBe('Failed to fetch order')
  })
})