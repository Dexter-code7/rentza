import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductDetails from './pages/ProductDetails';
import Shop from './pages/Shop';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOrders from './pages/admin/AdminOrders';
import AdminInventory from './pages/admin/AdminInventory';
import AdminProductForm from './pages/admin/AdminProductForm';
import AdminUsers from './pages/admin/AdminUsers';
import AdminQuotations from './pages/admin/AdminQuotations';
import AdminWallet from './pages/admin/AdminWallet';
import AdminSettings from './pages/admin/AdminSettings';
import UserLayout from './components/user/UserLayout';
import UserDashboard from './pages/user/UserDashboard';
import UserQuotations from './pages/user/UserQuotations';
import UserOrders from './pages/user/UserOrders';
import UserWishlist from './pages/user/UserWishlist';
import UserSettings from './pages/user/UserSettings';
import UserWallet from './pages/user/UserWallet';
import UserVisits from './pages/user/UserVisits';
import RentToBuyTracker from './pages/user/RentToBuyTracker';
import UserBulkBuying from './pages/user/UserBulkBuying';
import VendorLayout from './components/vendor/VendorLayout';
import VendorDashboard from './pages/vendor/VendorDashboard';
import VendorBids from './pages/vendor/VendorBids';
import VendorContracts from './pages/vendor/VendorContracts';
import VendorSettings from './pages/vendor/VendorSettings';
import AdminBids from './pages/admin/AdminBids';
import AdminProperties from './pages/admin/AdminProperties';
import AdminPropertyForm from './pages/admin/AdminPropertyForm';
import AdminBulkBuying from './pages/admin/AdminBulkBuying';
import Checkout from './pages/Checkout';
import { ThemeProvider } from './context/ThemeProvider';
import { CartProvider } from './context/CartContext';
import './index.css';
import './admin.css';

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Router>
          <div className="app-container">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:category" element={<Shop />} />
            <Route path="/properties" element={<Properties />} />
            <Route path="/properties/:id" element={<PropertyDetails />} />
            <Route path="/product" element={<ProductDetails />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/checkout" element={<Checkout />} />
          {/* User Routes */}
          <Route path="/dashboard" element={<UserLayout />}>
            <Route index element={<UserDashboard />} />
            <Route path="visits" element={<UserVisits />} />
            <Route path="rent-to-buy" element={<RentToBuyTracker />} />
            <Route path="bulk-buying" element={<UserBulkBuying />} />
            <Route path="quotations" element={<UserQuotations />} />
            <Route path="orders" element={<UserOrders />} />
            <Route path="wishlist" element={<UserWishlist />} />
            <Route path="wallet" element={<UserWallet />} />
            <Route path="settings" element={<UserSettings />} />
          </Route>
          
          {/* Vendor Routes */}
          <Route path="/vendor" element={<VendorLayout />}>
            <Route index element={<VendorDashboard />} />
            <Route path="bids" element={<VendorBids />} />
            <Route path="contracts" element={<VendorContracts />} />
            <Route path="settings" element={<VendorSettings />} />
          </Route>
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="bulk-buying" element={<AdminBulkBuying />} />
            <Route path="properties" element={<AdminProperties />} />
            <Route path="properties/add" element={<AdminPropertyForm />} />
            <Route path="properties/edit/:id" element={<AdminPropertyForm />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="inventory" element={<AdminInventory />} />
            <Route path="inventory/add" element={<AdminProductForm />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="quotations" element={<AdminQuotations />} />
            <Route path="bids" element={<AdminBids />} />
            <Route path="wallet" element={<AdminWallet />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </div>
    </Router>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
