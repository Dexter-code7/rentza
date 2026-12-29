import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeProvider';
import { CartProvider } from './context/CartContext';
import MobileBottomNav from './components/MobileBottomNav';
import './index.css';
import './admin.css';

// Eagerly load primary landing page for instant first paint
import Home from './pages/Home';

// Lazy-load secondary, checkout, and role-specific routes for fast mobile bundle loading
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const Shop = lazy(() => import('./pages/Shop'));
const Properties = lazy(() => import('./pages/Properties'));
const PropertyDetails = lazy(() => import('./pages/PropertyDetails'));
const Checkout = lazy(() => import('./pages/Checkout'));

const AdminLayout = lazy(() => import('./components/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders'));
const AdminInventory = lazy(() => import('./pages/admin/AdminInventory'));
const AdminProductForm = lazy(() => import('./pages/admin/AdminProductForm'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminQuotations = lazy(() => import('./pages/admin/AdminQuotations'));
const AdminWallet = lazy(() => import('./pages/admin/AdminWallet'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));
const AdminBids = lazy(() => import('./pages/admin/AdminBids'));
const AdminProperties = lazy(() => import('./pages/admin/AdminProperties'));
const AdminPropertyForm = lazy(() => import('./pages/admin/AdminPropertyForm'));
const AdminBulkBuying = lazy(() => import('./pages/admin/AdminBulkBuying'));

const UserLayout = lazy(() => import('./components/user/UserLayout'));
const UserDashboard = lazy(() => import('./pages/user/UserDashboard'));
const UserQuotations = lazy(() => import('./pages/user/UserQuotations'));
const UserOrders = lazy(() => import('./pages/user/UserOrders'));
const UserWishlist = lazy(() => import('./pages/user/UserWishlist'));
const UserSettings = lazy(() => import('./pages/user/UserSettings'));
const UserWallet = lazy(() => import('./pages/user/UserWallet'));
const UserVisits = lazy(() => import('./pages/user/UserVisits'));
const RentToBuyTracker = lazy(() => import('./pages/user/RentToBuyTracker'));
const UserBulkBuying = lazy(() => import('./pages/user/UserBulkBuying'));

const VendorLayout = lazy(() => import('./components/vendor/VendorLayout'));
const VendorDashboard = lazy(() => import('./pages/vendor/VendorDashboard'));
const VendorBids = lazy(() => import('./pages/vendor/VendorBids'));
const VendorContracts = lazy(() => import('./pages/vendor/VendorContracts'));
const VendorSettings = lazy(() => import('./pages/vendor/VendorSettings'));

function RouteLoader() {
  return (
    <div style={{
      minHeight: '60vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem',
      color: 'var(--text-muted, #94a3b8)'
    }}>
      <div className="route-spinner" />
      <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Loading RENTZA...</span>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Router>
          <div className="app-container">
            <Suspense fallback={<RouteLoader />}>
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
            </Suspense>
            <MobileBottomNav />
          </div>
        </Router>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
