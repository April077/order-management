// app/api/orders/route.test.ts
import { POST } from './route'
import { prisma } from '@/lib/prisma'

// Mock Prisma Client
jest.mock('@/lib/prisma', () => ({
  prisma: {
    order: {
      create: jest.fn(),
    },
  },
}))

// Type the mock properly
const mockCreate = prisma.order.create as jest.MockedFunction<typeof prisma.order.create>

describe('POST /api/orders', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should create an order successfully', async () => {
    // Arrange: Setup mock data
    const mockOrder = {
      id: 'order-123',
      customerName: 'John Doe',
      customerPhone: '1234567890',
      customerAddress: '123 Main Street',
      items: [{ id: '123e4567-e89b-12d3-a456-426614174000' }],
    }

    mockCreate.mockResolvedValue(mockOrder as any)

    // Act: Create request and call API
    const request = new Request('http://localhost:3000/api/orders', {
      method: 'POST',
      body: JSON.stringify({
        customerName: 'John Doe',
        customerPhone: '1234567890',
        customerAddress: '123 Main Street',
        items: [{ id: '123e4567-e89b-12d3-a456-426614174000' }],
      }),
    })

    const response = await POST(request)
    const data = await response.json()

    // Assert: Check results
    expect(response.status).toBe(201)
    expect(data).toEqual(mockOrder)
  })

  it('should return 400 for invalid customer name', async () => {
    const request = new Request('http://localhost:3000/api/orders', {
      method: 'POST',
      body: JSON.stringify({
        customerName: 'J', // Too short (min 2 characters)
        customerPhone: '1234567890',
        customerAddress: '123 Main Street',
        items: [{ id: '123e4567-e89b-12d3-a456-426614174000' }],
      }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data).toEqual({ message: 'Invalid input' })
  })

  it('should return 400 for invalid phone number', async () => {
    const request = new Request('http://localhost:3000/api/orders', {
      method: 'POST',
      body: JSON.stringify({
        customerName: 'John Doe',
        customerPhone: 'abc123', // Contains letters
        customerAddress: '123 Main Street',
        items: [{ id: '123e4567-e89b-12d3-a456-426614174000' }],
      }),
    })

    const response = await POST(request)

    expect(response.status).toBe(400)
  })

  it('should return 400 for short phone number', async () => {
    const request = new Request('http://localhost:3000/api/orders', {
      method: 'POST',
      body: JSON.stringify({
        customerName: 'John Doe',
        customerPhone: '123', // Too short (min 10 digits)
        customerAddress: '123 Main Street',
        items: [{ id: '123e4567-e89b-12d3-a456-426614174000' }],
      }),
    })

    const response = await POST(request)

    expect(response.status).toBe(400)
  })

  it('should return 400 for empty items array', async () => {
    const request = new Request('http://localhost:3000/api/orders', {
      method: 'POST',
      body: JSON.stringify({
        customerName: 'John Doe',
        customerPhone: '1234567890',
        customerAddress: '123 Main Street',
        items: [], // Empty array
      }),
    })

    const response = await POST(request)

    expect(response.status).toBe(400)
  })

  it('should return 400 for invalid UUID', async () => {
    const request = new Request('http://localhost:3000/api/orders', {
      method: 'POST',
      body: JSON.stringify({
        customerName: 'John Doe',
        customerPhone: '1234567890',
        customerAddress: '123 Main Street',
        items: [{ id: 'not-a-valid-uuid' }], // Invalid UUID
      }),
    })

    const response = await POST(request)

    expect(response.status).toBe(400)
  })

  it('should return 500 for database errors', async () => {
    mockCreate.mockRejectedValue(new Error('DB Error'))

    const request = new Request('http://localhost:3000/api/orders', {
      method: 'POST',
      body: JSON.stringify({
        customerName: 'John Doe',
        customerPhone: '1234567890',
        customerAddress: '123 Main Street',
        items: [{ id: '123e4567-e89b-12d3-a456-426614174000' }],
      }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(500)
    expect(data).toEqual({ message: 'DB Error' })
  })
})