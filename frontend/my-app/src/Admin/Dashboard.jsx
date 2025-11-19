import React, { useState, useMemo } from 'react';
import { Send, EyeOff, Save, ChevronRight, User, ShoppingCart, List, Plus } from 'lucide-react';

// The application is now UI-only. All Firebase boilerplate has been removed.
import { Link } from 'react-router-dom';
const InvoiceIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
        <path d="M12 2L2 12l10 10 10-10L12 2z" fill="#3B82F6"/>
        <path d="M10 8l4 4-4 4" stroke="#fff" strokeWidth="3"/>
    </svg>
);
    
// Mock Data for the invoice line items
const mockInvoiceItems = [
    { id: 1, name: 'Gas torch', qty: 60, unitPrice: 40.00, discount: 6, tax: 2 },
    { id: 2, name: 'Scrapers', qty: 45, unitPrice: 25.00, discount: 8, tax: 3 },
    { id: 3, name: 'Sealant guns', qty: 30, unitPrice: 50.00, discount: 5, tax: 5 },
    { id: 4, name: 'Heat gun', qty: 80, unitPrice: 60.00, discount: 9, tax: 4 },
    { id: 5, name: 'Mixing paddles', qty: 15, unitPrice: 15.00, discount: 8, tax: 2 },
];


const Header = () => (
    <header className="fixed flex p-4 ml-4 bg-white border-b border-gray-100 shadow-sm justifyafter:-between iml-10 tems-center z10 ml-ight-0 lft-0 mlop-0 m">
        <div className="flex text-sm font-medium tems-center">
            <span className="text-gray-500">Invoices</span>
            <ChevronRight className="w-4 h-4 mx-1 text-gray-400" />
            <span className="font-semibold text-gray-900">New Invoices</span>
        </div>
        <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-500 transition rounded-full hover:text-gray-700 hover:bg-gray-50">
                <Save className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-2 p-1.5 bg-gray-100 rounded-full">
                <img
                    className="object-cover w-8 h-8 rounded-full"
                    src={`https://placehold.co/100x100/3b82f6/ffffff?text=BM`}
                    alt="User Avatar"
                    onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/100x100/3b82f6/ffffff?text=BM"; }}
                />
              <Link to="/admin/profile">  <div className="hidden text-sm sm:block">
                    <div className="font-semibold text-gray-800">Brown Martin</div>
                    <div className="text-xs text-gray-500">Business owner</div>
                </div></Link>
            </div>
        </div>
    </header>
);

const SectionButton = ({ icon: Icon, label, isActive = false }) => (
    <button className={`flex items-center px-4 py-2 rounded-lg text-sm transition ${
        isActive
            ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
            : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
    }`}>
        <Icon className="w-4 h-4 mr-2" />
        {label}
    </button>
);

const ActionButton = ({ icon: Icon, label, primary = false }) => (
    <button className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition ${
        primary
            ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200'
            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
    }`}>
        <Icon className="w-4 h-4 mr-2" />
        {label}
    </button>
);

const InputGroup = ({ label }) => (
    <div className="mb-4">
        <label className="block mb-1 text-sm font-semibold text-gray-700">{label}</label>
        <div className="p-3 text-sm text-gray-800 transition border border-gray-300 rounded-lg bg-gray-50 focus-within:ring-2 focus-within:ring-blue-500">
            <input
                type="text"
                className="w-full placeholder-gray-400 bg-transparent outline-none"
                placeholder="Add Calculated"
            />
        </div>
    </div>
);

const ProductTable = ({ items }) => (
    <div className="mt-6 overflow-x-auto border border-gray-200 rounded-xl">
        <table className="min-w-full divide-y divide-gray-200">
            <thead className="text-xs font-semibold tracking-wider text-gray-500 uppercase bg-gray-50">
                <tr>
                    <th className="px-4 py-3 text-left">S.No</th>
                    <th className="px-4 py-3 text-left">Product Name</th>
                    <th className="px-4 py-3 text-left">Quantity</th>
                    <th className="px-4 py-3 text-left">Unit Price</th>
                    <th className="px-4 py-3 text-left">Discount %</th>
                    <th className="px-4 py-3 text-left">Tax %</th>
                </tr>
            </thead>
            <tbody className="text-sm bg-white divide-y divide-gray-100">
                {items.map((item, index) => (
                    <tr key={item.id} className="transition hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-900">{index + 1}</td>
                        <td className="px-4 py-3 text-gray-700">{item.name}</td>
                        <td className="px-4 py-3 text-gray-700">{item.qty}pcs</td>
                        <td className="px-4 py-3 text-gray-700">{item.unitPrice.toFixed(2)}$</td>
                        <td className="px-4 py-3 text-gray-700">{item.discount}%</td>
                        <td className="px-4 py-3 text-gray-700">{item.tax}%</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const SummaryRow = ({ label, value, isGrandTotal = false }) => (
    <div className={`flex justify-between items-center py-1 ${isGrandTotal ? 'text-lg font-bold text-gray-900 mt-2 pt-3 border-t border-gray-200' : 'text-sm text-gray-700'}`}>
        <span className={isGrandTotal ? 'uppercase' : 'font-medium'}>{label}</span>
        <span className={isGrandTotal ? 'text-xl text-blue-600' : 'font-semibold'}>{value}</span>
    </div>
);

const InvoicePreviewCard = ({ items }) => {
    const calculatedTotals = useMemo(() => {
        // Mock values based on the original image for display purposes
        return {
            subTotal: 190.00,
            discountApplied: 36,
            taxApplied: 13,
            grandTotal: 137.40,
        };
    }, [items]);

    return (
        <div className="flex flex-col h-full p-6 bg-white shadow-xl rounded-2xl">
            {/* Top Header */}
            <div className="flex items-start justify-between mb-8">
                <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg shadow-blue-300">
                    <InvoiceIcon />
                </div>
                <div className="text-sm text-right text-gray-800">
                    <p className="text-base font-semibold">19th Street, Mckinney Walker</p>
                    <p>Jaddah</p>
                    <p>+1-0281-856-6521</p>
                </div>
            </div>

            {/* Invoice Details */}
            <div className="p-4 mb-6 text-sm border border-blue-100 bg-blue-50/50 rounded-xl">
                <p><strong>Invoice Number:</strong> INV-04568</p>
                <p><strong>Date Issued:</strong> Nov 01, 2025</p>
                <p><strong>Due Date:</strong> Nov 10, 2025</p>
                <p className="mt-2"><strong>To:</strong> Thomas Shelby</p>
                <p>thomasshelby@gmil.com</p>
                <p>Houston, Texas</p>
                <p className='mt-2 border-b border-blue-200'></p>
                <p className="pt-2 font-mono text-xs text-right text-gray-500">77002</p>
            </div>

            <h3 className="mb-2 font-bold text-gray-800">Project Description :</h3>
            <p className="mb-6 text-sm text-gray-600">Add a brief and concise description of the project, item, or service here.</p>

            {/* Product Details Table */}
            <h3 className="mb-2 font-bold text-gray-800">Product Details</h3>
            <ProductTable items={items} />

            {/* Total Summary */}
            <div className="w-full max-w-xs mt-6 ml-auto">
                <SummaryRow label="Subtotal" value={`${calculatedTotals.subTotal.toFixed(2)}$`} />
                <SummaryRow label="Discount Applied" value={`${calculatedTotals.discountApplied}%`} />
                <SummaryRow label="Tax Applied" value={`${calculatedTotals.taxApplied}%`} />
                <SummaryRow label="Grand Total" value={`${calculatedTotals.grandTotal.toFixed(2)}$`} isGrandTotal={true} />
            </div>

            {/* Terms & Conditions */}
            <div className="pt-8 mt-auto">
                <h3 className="mb-2 font-bold text-gray-800">Terms & Conditions :</h3>
                <p className="mb-6 text-xs text-gray-600">
                    Above information is not an invoice and only a estimate goods services. Payment will be due prior to provision or delivery of goods / services. Please Confirm Your Acceptance Of This Quote
                </p>

                <div className="flex justify-end pt-4">
                    <div className="w-48 text-xs text-center text-gray-500">
                        <div className="pt-1 border-t border-gray-400">Authorized Signature</div>
                    </div>
                </div>
            </div>
        </div>
    );
}


const MainContent = ({ items, setItems }) => {
    return (
        <div className="p-4 pt-20 sm:p-8">
            <div className="mx-auto max-w-7xl">
                <div className="flex flex-col mb-6 md:flex-row md:justify-between md:items-center">
                    <h1 className="mb-4 text-3xl font-extrabold text-gray-900 md:mb-0">New Invoice</h1>
                    <div className="flex space-x-2">
                        <ActionButton icon={EyeOff} label="Hide Preview" />
                        <ActionButton icon={Save} label="Save as Draft" />
                        <ActionButton icon={Send} label="Send Invoice" primary={true} />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* LEFT PANEL: Invoice Details Form */}
                    <div className="lg:col-span-2">
                        <div className="p-6 bg-white border border-gray-100 shadow-xl sm:p-8 rounded-2xl">
                            {/* Section Buttons */}
                            <div className="flex flex-wrap gap-3 pb-4 mb-8 border-b border-gray-200">
                                <SectionButton icon={User} label="Customer Details" isActive={true} />
                                <SectionButton icon={ShoppingCart} label="Order Sources" />
                                <SectionButton icon={Plus} label="Add Product" />
                                <SectionButton icon={List} label="Price Summary" />
                                <button className="p-2 text-gray-600 transition rounded-lg hover:bg-gray-100">
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Input Fields */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                                <InputGroup label="Sub Total" />
                                <InputGroup label="Total Discount Applied" />
                                <InputGroup label="Total Tax Applied" />
                                <InputGroup label="Grand Total" />
                            </div>

                            <div className="mt-8">
                                <h3 className="mb-4 text-xl font-bold text-gray-800">Product Details</h3>
                                <div className="p-4 border border-gray-200 bg-gray-50 rounded-xl">
                                    {/* Placeholder for Product Entry form */}
                                    <p className="text-sm text-gray-500">Add form fields here to input new products (e.g., Name, Qty, Price).</p>
                                </div>
                                <div className="flex justify-end mt-4">
                                    <button className="flex items-center text-sm font-medium text-blue-600 transition hover:text-blue-700">
                                        <Plus className="w-4 h-4 mr-1" /> Add New Item
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Action Buttons */}
                        <div className="flex justify-start mt-8 space-x-4">
                            <button className="px-8 py-3 text-lg font-semibold text-white transition bg-gray-800 shadow-lg rounded-xl shadow-gray-300 hover:bg-gray-900">
                                Submit
                            </button>
                            <button className="px-8 py-3 text-lg font-semibold text-white transition bg-gray-800 shadow-lg rounded-xl shadow-gray-300 hover:bg-gray-900">
                                Preview
                            </button>
                        </div>
                    </div>

                    {/* RIGHT PANEL: Live Invoice Preview */}
                    <div className="lg:col-span-1 min-h-[800px]">
                        <InvoicePreviewCard items={items} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function App() {
    const [items, setItems] = useState(mockInvoiceItems); // Use mock data for display

    return (
        <div className="min-h-screen font-sans antialiased bg-gray-50">
            <style>
                {/* Custom styling for the logo/icon if needed */}
                {`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
                body { font-family: 'Inter', sans-serif; }
                `}
            </style>
            <Header />
            <MainContent items={items} setItems={setItems} />
        </div>
    );
}