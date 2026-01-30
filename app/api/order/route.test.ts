// app/api/orders/route.test.ts
import { POST } from './route'
import { db } from '@/lib/db'

describe('POST /api/orders (in-memory)', () => {
  beforeEach(() => {
    db.orders = [] // reset in-memory DB
  })

  it('should create an order successfully', async () => {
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

    expect(response.status).toBe(201)
    expect(data).toHaveProperty('id')
    expect(data.customerName).toBe('John Doe')
    expect(data.items.length).toBe(1)
    expect(db.orders.length).toBe(1) 
  })
})
