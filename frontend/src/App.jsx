import { BrowserRouter as Router, Routes, Route } from "react-router";
import { Toaster } from "react-hot-toast";

import StoreLayout from "./layouts/StoreLayout";
import {CartProvider} from "./providers/CartProvider";

import Home from "./pages/user/Home";
import Shop from "./pages/user/Shop";
import Checkout from "./pages/user/Checkout";
import TrackOrder from "./pages/user/TrackOrder";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";

function App() {
  return (
    <CartProvider>
      <Router>
        <Toaster position="top-right" /> {/* For notifications */}
        <Routes>
          {/* USER ROUTES */}
          <Route path="/" element={<StoreLayout />}>
            <Route index element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/track-order" element={<TrackOrder />} />
          </Route>

          {/* ADMIN ROUTES */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
