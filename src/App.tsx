import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Shipping from './pages/Shipping';
<<<<<<< HEAD
import { CartProvider, useCart } from './contexts/CartContext';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Warranty from './pages/Warranty';
=======
import ProductsInfo from './pages/ProductsInfo';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import { type Product } from './data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}
>>>>>>> origin/main

export default function App() {
  // 1. Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('hydra_dark') === 'true';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('hydra_dark', String(darkMode));
  }, [darkMode]);

  return (
    <BrowserRouter>
<<<<<<< HEAD
      <CartProvider>
        <StoreLayout darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
      </CartProvider>
=======
      <div className="bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-100 min-h-screen flex flex-col transition-colors">
        <Header
          cartCount={cartCount}
          darkMode={darkMode}
          toggleDarkMode={() => setDarkMode(!darkMode)}
        />

        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/products" element={<Products addToCart={addToCart} />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/products-info/:id" element={<ProductsInfo addToCart={addToCart} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<About />} />
        </Routes>

        <Footer />
      </div>
>>>>>>> origin/main
    </BrowserRouter>
  );
}

function StoreLayout({ darkMode, toggleDarkMode }: { darkMode: boolean; toggleDarkMode: () => void }) {
  const { products, addProductToCart } = useCart();
  const cartCount = products.reduce((sum, item) => sum + item.quantity, 0);
  return <div className="bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-100 min-h-screen flex flex-col transition-colors">
    <Header cartCount={cartCount} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
    <Routes>
      <Route path="/" element={<Home addToCart={addProductToCart} />} />
      <Route path="/products" element={<Products addToCart={addProductToCart} />} />
      <Route path="/shipping" element={<Shipping />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/warranty" element={<Warranty />} />
    </Routes>
    <Footer />
  </div>;
}
