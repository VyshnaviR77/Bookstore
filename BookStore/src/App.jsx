import { useEffect, useState } from "react";
import "./App.css";
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { faBook } from '@fortawesome/free-solid-svg-icons'

import { Route, Routes } from "react-router-dom";
import Home from "./Users/pages/Home";
import Preloader from "./components/Preloader";
import Auth from "./Pages/Auth";
import AddBokks from "./Users/pages/AddBokks";
import Profile from "./Users/pages/Profile";
import Careers from "./Users/pages/Careers";
import Contact from "./Users/pages/Contact";
import AdmindashBoard from "./Admin/pages/AdmindashBoard";
import ResourceAdmin from "./Admin/pages/ResourceAdmin";
import Careeradmin from "./Admin/pages/Careeradmin";
import SettingsAdmin from "./Admin/pages/SettingsAdmin";
import Pnf from "./Pages/Pnf";
import ViewBook from "./Users/pages/ViewBook";
import { ToastContainer } from "react-toastify";
import PaymentError from "./Users/pages/PaymentError";
import Paymentsuccess from "./Users/pages/Paymentsuccess";
function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        theme="colored"
      />

      <div>
        {/* <h2>BookStore</h2> */}
        {/* <FontAwesomeIcon icon={faBook} /> */}

        <Routes>
          <Route path="/" element={loading ? <Preloader /> : <Home />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Auth register />} />
          <Route path="/all-books" element={<AddBokks />} />
          <Route path="/books/:id/view" element={<ViewBook />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin-dashboard" element={<AdmindashBoard />} />
          <Route path="/admin-resources" element={<ResourceAdmin />} />
          <Route path="/admin-careers" element={<Careeradmin />} />
          <Route path="/admin-setting" element={<SettingsAdmin />} />
          <Route path="/payment-success" element={<Paymentsuccess />} />
          <Route path="/payment-error" element={<PaymentError />} />

          <Route path="/*" element={<Pnf />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
