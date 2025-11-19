import React, { useState } from 'react';
import { Eye, Save, Send, ChevronRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

// Initial Data
const initialFormData = {
  customerName: 'Brown Martin',
  companyName: 'Digital Thermal',
  deliveryAddress: '901 Bagby, between McKinney and Walker, Houston',
  city: 'Houston',
  state: 'Texas',
  postalCode: '77002',
  email: 'thomasshelby@gmail.com',
  phoneNumber: '+1-281-658-5421',
  specialInstruction: 'Type Special Note',
};

// Reusable Input Component
const FormInput = ({ id, label, value, onChange, type = 'text', readOnly = false }) => (
  <div>
    <label htmlFor={id} className="block mb-1 text-sm font-semibold text-gray-700 capitalize">
      {label.replace(/([A-Z])/g, " $1")}
    </label>
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      readOnly={readOnly}
      className={`w-full p-3 border border-gray-300 outline-none rounded-xl text-sm ${
        readOnly
          ? "bg-white text-gray-800 font-medium"
          : "bg-gray-50 focus:ring-2 focus:ring-blue-500 text-gray-800"
      }`}
    />
  </div>
);

// Reusable Select-like Input
const SelectInput = ({ id, label, value, onChange }) => (
  <div>
    <label htmlFor={id} className="block mb-1 text-sm font-semibold text-gray-700 capitalize">
      {label.replace(/([A-Z])/g, " $1")}
    </label>
    <div className="relative">
      <input
        id={id}
        type="text"
        value={value}
        onChange={onChange}
        className="w-full p-3 pr-10 text-sm text-gray-800 border border-gray-300 outline-none rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500"
      />
      <ChevronDown className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 pointer-events-none right-3 top-1/2" />
    </div>
  </div>
);

// MAIN COMPONENT
const Quotations = () => {
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <div className="flex w-full min-h-screen font-sans bg-gray-50">
      <div className="flex flex-col flex-1">
        <div className="flex w-full gap-10 p-8 overflow-y-auto">
          
          {/* Left (Form Section) */}
          <div className="w-3/5">
            
            {/* Header -- Buttons */}
            <header className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-extrabold text-gray-900">New Invoice</h1>

              <div className="flex space-x-3 text-sm">
                <button className="flex items-center gap-1 px-4 py-2 text-gray-700 transition bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-100">
                  <Eye className="w-4 h-4" /> Hide Preview
                </button>

                <button className="flex items-center gap-1 px-4 py-2 text-gray-700 transition bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-100">
                  <Save className="w-4 h-4" /> Save as Draft
                </button>

                <button className="flex items-center gap-1 px-4 py-2 font-medium text-white transition bg-blue-600 rounded-lg shadow-md hover:bg-blue-700">
                  <Send className="w-4 h-4" /> Send Invoice
                </button>
              </div>
            </header>

            {/* Tabs */}
            <nav className="flex items-center mb-6 space-x-2 border-b border-gray-200">
              {["Customer Details", "Order Sources", "Add Product", "Price Summary"].map((tab, i) => (
                <button
                  key={i}
                  className={`px-3 py-2 text-sm font-medium rounded-t-lg transition-colors duration-200 flex items-center ${
                    i === 0
                      ? "bg-white text-blue-600 border border-gray-200 border-b-white shadow-sm"
                      : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  {tab}
                </button>
              ))}
              <ChevronRight className="w-5 h-5 ml-2 text-gray-400" />
            </nav>

            {/* FORM */}
            <div className="p-8 bg-white shadow-xl rounded-2xl">
              
              <div className="grid grid-cols-2 gap-6 mb-6">
                <FormInput id="customerName" label="Customer Name" value={formData.customerName} onChange={handleChange} />
                <FormInput id="companyName" label="Company Name" value={formData.companyName} onChange={handleChange} />
              </div>

              <div className="mb-6">
                <FormInput id="deliveryAddress" label="Delivery Address" value={formData.deliveryAddress} onChange={handleChange} />
              </div>

              <div className="grid grid-cols-3 gap-6 mb-6">
                <SelectInput id="city" label="City" value={formData.city} onChange={handleChange} />
                <SelectInput id="state" label="State" value={formData.state} onChange={handleChange} />
                <SelectInput id="postalCode" label="Postal Code" value={formData.postalCode} onChange={handleChange} />
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <FormInput id="email" label="Email" type="email" value={formData.email} onChange={handleChange} />
                <FormInput id="phoneNumber" label="Phone Number" type="tel" value={formData.phoneNumber} onChange={handleChange} />
              </div>

              <div className="mb-8">
                <label htmlFor="specialInstruction" className="block mb-1 text-sm font-semibold text-gray-700">
                  Special Instruction
                </label>
                <textarea
                  id="specialInstruction"
                  rows="3"
                  value={formData.specialInstruction}
                  onChange={handleChange}
                  className="w-full p-3 text-sm text-gray-800 border border-gray-300 outline-none rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-start gap-4">
                <button className="w-40 px-6 py-3 text-lg font-semibold text-white transition bg-gray-800 rounded-xl hover:bg-black">
                  Next
                </button>
                <button className="w-40 px-6 py-3 text-lg font-semibold text-gray-700 transition bg-gray-200 rounded-xl hover:bg-gray-300">
                  Preview
                </button>
              </div>

            </div>
          </div>

          {/* Right (Preview Section) */}
          <div className="w-2/5 mt-0">
            <div className="sticky p-6 bg-white border border-gray-200 shadow-xl top-8 rounded-xl">

              {/* Preview Header */}
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center justify-center w-12 h-12 text-lg font-bold text-white bg-blue-600 rounded-lg">
                  SD
                </div>

                <div className="text-sm text-right text-gray-600">
                  <p className="font-semibold text-gray-800">19th Street, McKinney Walker</p>
                  <p>Jaddah</p>
                  <p className="font-semibold text-gray-800">+1-0281-856-6521</p>
                  <p className="mt-4 font-bold text-gray-900">77002</p>
                </div>
              </div>

              {/* Customer Preview */}
              <h2 className="text-base font-bold text-gray-800">{formData.customerName}</h2>
              <p className="mb-4 text-sm text-gray-600">{formData.email}</p>
              <p className="mb-4 text-sm text-gray-600">{formData.phoneNumber}</p>
              <p className="mb-4 text-sm text-gray-600">{formData.city}, {formData.state}</p>

              {/* Invoice Info */}
              <div className="mb-8 text-sm">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700">Invoice Number :</span>
                  <span className="font-semibold text-gray-900">INV-04568</span>
                </div>

                <div className="flex justify-between mb-2">
                  <span className="text-gray-700">Date Issued :</span>
                  <span>Nov 01, 2025</span>
                </div>

                <div className="flex justify-between mb-4">
                  <span className="text-gray-700">Due Date :</span>
                  <span className="font-semibold text-red-600">Nov 10, 2025</span>
                </div>

                <hr className="my-4 border-t-2 border-blue-600" />

                <h3 className="mb-2 font-semibold text-gray-800">Project Description:</h3>
                <p className="text-sm italic text-gray-500">
                  Add a brief and concise description of the project, item, or service here.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Quotations;
