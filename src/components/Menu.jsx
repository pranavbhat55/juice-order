function Menu({ items, onAddToCart }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Menu</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map(item => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200"
          >
            <div className="relative">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextElementSibling.style.display = 'flex'
                }}
              />
              <div className="w-full h-48 bg-gradient-to-br from-orange-100 to-pink-100 flex items-center justify-center" style={{display: 'none'}}>
                <span className="text-8xl animate-bounce">{item.emoji}</span>
              </div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
                <span className="text-4xl">{item.emoji}</span>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <span className="text-2xl">{item.emoji}</span>
                  {item.name}
                </h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-2xl font-bold text-green-600">₹{item.price}</span>
                <button
                  onClick={() => onAddToCart(item)}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Menu

