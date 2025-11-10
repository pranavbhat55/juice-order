import { useState } from 'react'
import Menu from './components/Menu'
import Cart from './components/Cart'

const menuItems = [
  {
    id: 1,
    name: 'Mango Juice',
    description: 'Fresh sweet mango juice, chilled and refreshing',
    price: 80,
    image: 'https://imgs.search.brave.com/89l3ZxnG0swQkhzuBJvDBlGuTUespZmwdJMbw-8uSdw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1wc2Qv/bWFuZ28tanVpY2Ut/Z2xhc3Mtd2l0aC1m/cnVpdC1waWVjZXMt/d29vZGVuLWJvYXJk/XzEyNzA4MjMtMjgw/OTcuanBnP3NlbXQ9/YWlzX2h5YnJpZCZ3/PTc0MCZxPTgw',
    emoji: '🥭'
  },
  {
    id: 2,
    name: 'Watermelon Juice',
    description: 'Cool and hydrating watermelon juice, perfect for summer',
    price: 70,
    image: 'https://imgs.search.brave.com/NVVjOhkex6xa3VWL-f16aXLSMTcaUbcFhcvVJSYSaxM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZS5zaHV0dGVyc3Rv/Y2suY29tL2ltYWdl/LXBob3RvL3dhdGVy/bWVsb24tanVpY2Ut/ZHJpbmtpbmctZ2xh/c3Mtc3BsYXNoaW5n/LTI2MG53LTY1MTM3/Njc4Ni5qcGc',
    emoji: '🍉'
  },
  {
    id: 3,
    name: 'Orange Juice',
    description: 'Freshly squeezed orange juice, rich in vitamin C',
    price: 75,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&h=300&fit=crop&auto=format',
    emoji: '🍊'
  },
  {
    id: 4,
    name: 'Pineapple Mocktail',
    description: 'Tropical pineapple mocktail with mint and lime',
    price: 120,
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop&auto=format',
    emoji: '🍍'
  },
  {
    id: 5,
    name: 'Strawberry Mojito',
    description: 'Refreshing strawberry mojito mocktail with fresh mint',
    price: 130,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop&auto=format',
    emoji: '🍓'
  },
  {
    id: 6,
    name: 'Blue Lagoon Mocktail',
    description: 'Beautiful blue mocktail with lemon and soda',
    price: 140,
    image: 'https://imgs.search.brave.com/ICN22gJ4xz4vS25Y6S7UVVmAV5nlEKnsZU5wf-rdqRw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTcz/ODczOTAyMS9waG90/by9ibHVlLWxhZ29v/bi1kcmluay1vbi1i/YXItaW4tcmVzdGF1/cmFudC5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9Tk5rdVZ1/eW9hMnZyYXBaVmo4/OFAxX0xxcGJNeXdm/dDU3U1JTc2RpU09J/VT0',
    emoji: '🧊'
  },
  {
    id: 7,
    name: 'Lemonade',
    description: 'Classic fresh lemonade, sweet and tangy',
    price: 60,
    image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9f?w=400&h=300&fit=crop&auto=format',
    emoji: '🍋'
  },
  {
    id: 8,
    name: 'Virgin Mojito',
    description: 'Minty fresh virgin mojito with lime and soda',
    price: 110,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop&auto=format',
    emoji: '🌿'
  }
]

function App() {
  const [cart, setCart] = useState([])
  const [showThankYou, setShowThankYou] = useState(false)

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id)
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ))
    } else {
      setCart([...cart, { ...item, quantity: 1 }])
    }
  }

  const removeFromCart = (itemId) => {
    const existingItem = cart.find(cartItem => cartItem.id === itemId)
    if (existingItem && existingItem.quantity > 1) {
      setCart(cart.map(cartItem =>
        cartItem.id === itemId
          ? { ...cartItem, quantity: cartItem.quantity - 1 }
          : cartItem
      ))
    } else {
      setCart(cart.filter(cartItem => cartItem.id !== itemId))
    }
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const clearCart = () => {
    setCart([])
  }

  const handleCheckout = () => {
    if (cart.length > 0) {
      setShowThankYou(true)
      setCart([])
      setTimeout(() => {
        setShowThankYou(false)
      }, 4000)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-gray-900">🥤 Juice & Drinks</h1>
          <p className="text-gray-600 mt-1">Fresh juices and refreshing mocktails delivered to you</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Menu items={menuItems} onAddToCart={addToCart} />
          </div>
          <div className="lg:col-span-1">
            <Cart 
              cart={cart} 
              onRemoveFromCart={removeFromCart}
              onAddToCart={addToCart}
              totalPrice={getTotalPrice()}
              onClearCart={clearCart}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </div>

      {showThankYou && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4 transform transition-all animate-scaleIn">
            <div className="text-center">
              <div className="text-6xl mb-4 animate-bounce">🎉</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Order Placed!</h2>
              <p className="text-lg text-gray-600 mb-6">
                Your order has been placed successfully. Thank you for ordering with us!
              </p>
              <p className="text-sm text-gray-500">
                Your refreshing drinks will be delivered soon! 🥤
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

