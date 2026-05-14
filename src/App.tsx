import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./contexts/CartContext";
import { AuthProvider } from "./contexts/AuthContext";
import ErrorBoundary from "./components/ErrorBoundary";
import { PageSkeleton } from "./components/Skeleton";
import OnboardingPage from "./pages/OnboardingPage";
import HomeFeed from "./pages/HomeFeed";
import Login from "./pages/Login";
import Register from "./pages/Register";

const Cart = lazy(() => import("./pages/Cart"));
const Orders = lazy(() => import("./pages/Orders"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Success = lazy(() => import("./pages/Success"));
const Tracking = lazy(() => import("./pages/Tracking"));
const Profile = lazy(() => import("./pages/Profile"));
const Search = lazy(() => import("./pages/Search"));
const Restaurant = lazy(() => import("./pages/Restaurant"));
const MenuItem = lazy(() => import("./pages/MenuItem"));
const EditProfile = lazy(() => import("./pages/EditProfile"));
const SavedAddresses = lazy(() => import("./pages/SavedAddresses"));
const PaymentMethods = lazy(() => import("./pages/PaymentMethods"));
const Notifications = lazy(() => import("./pages/Notifications"));
const HelpSupport = lazy(() => import("./pages/HelpSupport"));
const Favorites = lazy(() => import("./pages/Favorites"));

const LazyRoute = ({ children }: { children: React.ReactNode }) => (
  <ErrorBoundary>
    <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
  </ErrorBoundary>
);

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Routes>
          <Route path="/" element={<OnboardingPage />} />
          <Route path="/home" element={<HomeFeed />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<LazyRoute><Cart /></LazyRoute>} />
          <Route path="/orders" element={<LazyRoute><Orders /></LazyRoute>} />
          <Route path="/checkout" element={<LazyRoute><Checkout /></LazyRoute>} />
          <Route path="/success" element={<LazyRoute><Success /></LazyRoute>} />
          <Route path="/success/:id" element={<LazyRoute><Success /></LazyRoute>} />
          <Route path="/tracking" element={<LazyRoute><Tracking /></LazyRoute>} />
          <Route path="/tracking/:id" element={<LazyRoute><Tracking /></LazyRoute>} />
          <Route path="/profile" element={<LazyRoute><Profile /></LazyRoute>} />
          <Route path="/profile/edit" element={<LazyRoute><EditProfile /></LazyRoute>} />
          <Route path="/profile/addresses" element={<LazyRoute><SavedAddresses /></LazyRoute>} />
          <Route path="/profile/payment" element={<LazyRoute><PaymentMethods /></LazyRoute>} />
          <Route path="/profile/notifications" element={<LazyRoute><Notifications /></LazyRoute>} />
          <Route path="/profile/help" element={<LazyRoute><HelpSupport /></LazyRoute>} />
          <Route path="/search" element={<LazyRoute><Search /></LazyRoute>} />
          <Route path="/favorites" element={<LazyRoute><Favorites /></LazyRoute>} />
          <Route path="/restaurant/:name" element={<LazyRoute><Restaurant /></LazyRoute>} />
          <Route path="/menu-item/:id" element={<LazyRoute><MenuItem /></LazyRoute>} />
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;