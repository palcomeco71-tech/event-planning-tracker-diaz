import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react"; // ✅ Added useState import
import Menu from "./components/Menu";
import { BrowserRouter, Routes, Route } from "react-router-dom"; // ✅ use react-router-dom, not react-router
import './App.css';

import Home from "./pages/Home";
import Event from "./pages/Event";
import Task from "./pages/Task";
import User from "./pages/User";
import Vendor from "./pages/Vendor";
import Event_vendor from "./pages/Event_vendor";
import EventVendorModal from "./components/EventVendorModal";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [vendors, setVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState(null);

  const handleSaveVendor = (vendorData) => {
    if (selectedVendor) {
      // Update vendor
      setVendors((prev) =>
        prev.map((v) =>
          v.email === selectedVendor.email ? vendorData : v
        )
      );
    } else {
      // Add new vendor
      setVendors((prev) => [...prev, vendorData]);
    }
    setSelectedVendor(null);
  };

  return (
    <BrowserRouter>
      <Menu />
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">Event Vendors</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Add Vendor
        </button>

        <ul className="mt-6 space-y-2">
          {vendors.map((v, idx) => (
            <li
              key={idx}
              className="border p-3 rounded flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{v.name}</p>
                <p className="text-sm text-gray-600">{v.serviceType}</p>
              </div>
              <button
                onClick={() => {
                  setSelectedVendor(v);
                  setIsModalOpen(true);
                }}
                className="text-blue-600 hover:underline"
              >
                Edit
              </button>
            </li>
          ))}
        </ul>

        <EventVendorModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedVendor(null);
          }}
          onSave={handleSaveVendor}
          vendor={selectedVendor}
        />
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/event" element={<Event />} />
        <Route path="/task" element={<Task />} />
        <Route path="/user" element={<User />} />
        <Route path="/vendor" element={<Vendor />} />
        <Route path="/event_vendor" element={<Event_vendor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
