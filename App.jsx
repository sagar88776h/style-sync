</div>
        </div>
        {/* Desktop navigation */}
        <nav className="hidden sm:flex space-x-6">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => setCurrentPage(item.page)}
              className={`font-medium transition ${
                currentPage === item.page ? 'text-blue-600' : 'text-gray-700 hover:text-blue-500'
              }`}
            >
              {item.name}
            </button>
          ))}
        </nav>
        {/* Cart Icon */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setCurrentPage('cart')}
            className="relative text-gray-600 hover:text-blue-500 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 100 6 3 3 0 000-6zm9 0a3 3 0 100 6 3 3 0 000-6zm-12.75-9h16.5l-1.5 6h-13.5l-1.5-6z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Mobile sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-40 sm:hidden">
          <div className="absolute top-0 left-0 w-64 bg-white h-full shadow-md p-6 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavLinkClick(item.page)}
                className={`block w-full text-left font-medium py-2 px-3 rounded-lg transition ${
                  currentPage === item.page ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Page Content */}
      <main className="flex-grow pt-20 px-4 sm:px-8">{children}</main>

      {/* Footer */}
      <footer className="bg-white border-t py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} StyleSync. All rights reserved.
      </footer>
    </div>
  );
};

// Example pages
const HomePage = () => (
  <div className="text-center">
    <h1 className="text-4xl font-bold mb-4">Welcome to StyleSync</h1>
    <p className="text-gray-600">Your personalized fashion and virtual try-on hub.</p>
  </div>
);

const ShopPage = ({ addToCart }) => {
  const items = [
    { id: 1, name: 'T-Shirt', price: 499 },
    { id: 2, name: 'Jeans', price: 1199 },
    { id: 3, name: 'Jacket', price: 2499 },
  ];
  return (
    <div className="grid sm:grid-cols-3 gap-6">
      {items.map((item) => (
        <div key={item.id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
          <h3 className="font-semibold">{item.name}</h3>
          <p className="text-gray-600">₹{item.price}</p>
          <button
            onClick={() => addToCart(item)}
            className="mt-3 w-full bg-blue-600 text-white py-2 rounded-full hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

const CartPage = ({ cartItems, removeFromCart }) => (
  <div>
    <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
    {cartItems.length === 0 ? (
      <p>Your cart is empty.</p>
    ) : (
      <ul className="space-y-4">
        {cartItems.map((item, idx) => (
          <li key={idx} className="flex justify-between items-center bg-white p-3 rounded shadow">
            <span>{item.name} - ₹{item.price}</span>
            <button onClick={() => removeFromCart(idx)} className="text-red-500">Remove</button>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(savedCart);
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems([...cartItems, item]);
  };

  const removeFromCart = (idx) => {
    const newCart = [...cartItems];
    newCart.splice(idx, 1);
    setCartItems(newCart);
  };

  let pageContent;
  if (currentPage === 'home') pageContent = <HomePage />;
  else if (currentPage === 'shop') pageContent = <ShopPage addToCart={addToCart} />;
  else if (currentPage === 'cart') pageContent = <CartPage cartItems={cartItems} removeFromCart={removeFromCart} />;
  else pageContent = <p className="text-center">Page coming soon...</p>;

  return (
    <Layout currentPage={currentPage} setCurrentPage={setCurrentPage} cartCount={cartItems.length}>
      {pageContent}
    </Layout>
  );
}
