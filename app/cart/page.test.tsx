import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CartPage from './page'
import { useCartStore } from '../../store/cartStore'
import { useRouter } from 'next/navigation'

// mocks
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}))

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} />,
}))

jest.mock('../../store/cartStore', () => ({
  useCartStore: jest.fn(),
}))

global.fetch = jest.fn()

describe('Cart Modal', () => {
  const mockPush = jest.fn()
  const mockClearCart = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useRouter as jest.Mock).mockReturnValue({ push: mockPush })
  })

  const mockCart = [
    { id: '1', name: 'Pizza', price: 299, image: '/pizza.jpg' },
  ]

  // ✅ 1. Modal opens
  it('opens modal when Place Order is clicked', async () => {
    ;(useCartStore as jest.Mock).mockReturnValue({
      cart: mockCart,
      removeFromCart: jest.fn(),
      clearCart: jest.fn(),
    })

    render(<CartPage />)

    await userEvent.click(screen.getByText('Place Order'))

    expect(screen.getByText('Enter Details')).toBeInTheDocument()
  })

  // ✅ 2. Shows validation error
  it('shows error if form is submitted empty', async () => {
    ;(useCartStore as jest.Mock).mockReturnValue({
      cart: mockCart,
      removeFromCart: jest.fn(),
      clearCart: jest.fn(),
    })

    render(<CartPage />)

    await userEvent.click(screen.getByText('Place Order'))
    await userEvent.click(screen.getByText('Confirm Order'))

    expect(
      screen.getByText('Please fill all the fields')
    ).toBeInTheDocument()
  })

  // ✅ 3. Closes modal
  it('closes modal when Close is clicked', async () => {
    ;(useCartStore as jest.Mock).mockReturnValue({
      cart: mockCart,
      removeFromCart: jest.fn(),
      clearCart: jest.fn(),
    })

    render(<CartPage />)

    await userEvent.click(screen.getByText('Place Order'))
    await userEvent.click(screen.getByText('Close'))

    expect(
      screen.queryByText('Enter Details')
    ).not.toBeInTheDocument()
  })

  // ✅ 4. Successful submit
  it('submits order successfully', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ id: 'order-1' }),
    })

    ;(useCartStore as jest.Mock).mockReturnValue({
      cart: mockCart,
      removeFromCart: jest.fn(),
      clearCart: mockClearCart,
    })

    render(<CartPage />)

    await userEvent.click(screen.getByText('Place Order'))

    await userEvent.type(
      screen.getByPlaceholderText('Name'),
      'John'
    )
    await userEvent.type(
      screen.getByPlaceholderText('Phone'),
      '1234567890'
    )
    await userEvent.type(
      screen.getByPlaceholderText('Address'),
      'Delhi'
    )

    await userEvent.click(screen.getByText('Confirm Order'))

    expect(mockClearCart).toHaveBeenCalled()
    expect(mockPush).toHaveBeenCalledWith('/status')
  })
})
