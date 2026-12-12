import { useEffect, useState } from "react";
import Cart from "./pages/cart";
import Checkout from "./pages/Checkout";
import Warranty from "./pages/Warranty";
import { CartProvider } from "./contexts/CartContext";

function App() {
  const [page, setPage] = useState(() => window.location.hash.slice(1) || "cart");
  useEffect(() => {
    const updatePage = () => setPage(window.location.hash.slice(1) || "cart");
    window.addEventListener("hashchange", updatePage);
    return () => window.removeEventListener("hashchange", updatePage);
  }, []);

  const currentPage = page === "checkout" ? <Checkout /> : page === "warranty" ? <Warranty /> : <Cart />;
  return <CartProvider>{currentPage}</CartProvider>;
}

export default App;
