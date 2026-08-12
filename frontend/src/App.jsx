import { Routes, Route } from "react-router-dom";

import PublicLayout from "./components/layout/PublicLayout";
import ClientLayout from "./components/layout/ClientLayout";
import AdminLayout from "./components/layout/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Landing from "./pages/public/Landing";
import About from "./pages/public/About";
import Contact from "./pages/public/Contact";
import Services from "./pages/public/Services";
import Cart from "./pages/public/Cart";
import Checkout from "./pages/public/Checkout";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import TrackShipment from "./pages/public/TrackShipment";

import ClientOverview from "./pages/client/Overview";
import ClientOrders from "./pages/client/Orders";
import ClientOrderDetail from "./pages/client/OrderDetail";
import ClientProfile from "./pages/client/Profile";

import AdminOverview from "./pages/admin/Overview";
import AdminOrders from "./pages/admin/Orders";
import AdminOrderDetail from "./pages/admin/OrderDetail";
import AdminCreateGuestOrder from "./pages/admin/CreateGuestOrder";
import AdminProducts from "./pages/admin/Products";
import AdminPaymentProofs from "./pages/admin/PaymentProofs";
import AdminClients from "./pages/admin/Clients";
import AdminClientActivity from "./pages/admin/ClientActivity";

export default function App() {
  return (
    <Routes>
      {/* Public site */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/track" element={<TrackShipment />} />
        <Route
          path="*"
          element={
            <div className="mx-auto max-w-md px-4 py-28 text-center">
              <p className="eyebrow justify-center">Lost in transit</p>
              <h1 className="display mt-4 text-4xl">That parcel doesn't exist.</h1>
              <p className="mt-3 text-inkSoft">
                This page isn't on our map. Head back home, or track a shipment instead.
              </p>
            </div>
          }
        />
      </Route>

      {/* Client dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <ClientLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ClientOverview />} />
        <Route path="orders" element={<ClientOrders />} />
        <Route path="orders/:id" element={<ClientOrderDetail />} />
        <Route path="profile" element={<ClientProfile />} />
      </Route>

      {/* Admin dashboard */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminOverview />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="orders/new" element={<AdminCreateGuestOrder />} />
        <Route path="orders/:id" element={<AdminOrderDetail />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="payment-proofs" element={<AdminPaymentProofs />} />
        <Route path="clients" element={<AdminClients />} />
        <Route path="clients/:id" element={<AdminClientActivity />} />
      </Route>
    </Routes>
  );
}
