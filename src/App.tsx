import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopAndCategoryPage } from './pages/ShopAndCategoryPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-white text-gray-900">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/shop" element={<ShopAndCategoryPage />} />
              <Route path="/category/:slug" element={<ShopAndCategoryPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
          <Footer />
          <CartDrawer />
          <OrderConfirmationModal />
          <Toaster position="top-center" richColors dir="rtl" />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
