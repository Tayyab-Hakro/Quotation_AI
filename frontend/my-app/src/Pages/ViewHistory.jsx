import React from 'react';
import { FileText, CheckCircle, Clock, XCircle, Search } from 'lucide-react'; // Added Search icon for the header

// Sample data for the table as seen in the image
const quotationData = [
  { id: 'Q - 125', date: '12 Nov 2025', amount: '200,000', status: 'Approved' },
  { id: 'Q - 124', date: '08 Nov 2025', amount: '150,000', status: 'Approved' },
  { id: 'Q - 123', date: '02 Nov 2025', amount: '350,000', status: 'Pending' },
  { id: 'Q - 122', date: '28 Oct 2025', amount: '50,000', status: 'Approved' },
  { id: 'Q - 121', date: '25 Oct 2025', amount: '145,000', status: 'Pending' },
  { id: 'Q - 120', date: '23 Oct 2025', amount: '245,000', status: 'Approved' },
  { id: 'Q - 119', date: '20 Oct 2025', amount: '195,000', status: 'Pending' },
];

// Data for the four summary cards
const summaryCards = [
  { 
    title: 'Total Quotation', 
    value: '12', 
    subtitle: 'All your quotations', 
    icon: FileText, 
    valueColor: 'text-black',
    iconColor: 'text-blue-500' 
  },
  { 
    title: 'Approved', 
    value: '25%', 
    subtitle: 'Successfully approved', 
    icon: CheckCircle, 
    valueColor: 'text-black',
    iconColor: 'text-green-500' 
  },
  { 
    title: 'Pending', 
    value: '08', 
    subtitle: 'Waiting for review', 
    icon: Clock, 
    valueColor: 'text-black',
    iconColor: 'text-red-500' // Using red/pink icon color as suggested by the image for Pending
  },
  { 
    title: 'Reject', 
    value: '02', 
    subtitle: 'Declined quotations', 
    icon: XCircle, 
    valueColor: 'text-black',
    iconColor: 'text-red-500' 
  },
];

// Helper component for the summary cards
const StatCard = ({ title, value, subtitle, Icon, valueColor, iconColor }) => (
  <div className="flex-1 p-6 bg-white border border-gray-100 shadow-md rounded-xl">
    <div className="flex items-start">
      {/* Icon with light gray background, mimicking the image style */}
      <div className="p-2 mr-4 border border-gray-200 rounded-lg bg-gray-50">
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
      <div className='flex flex-col'>
        <h2 className="mb-1 text-xl font-bold text-gray-800">{title}</h2>
        <p className={`text-4xl font-bold ${valueColor}`}>{value}</p>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
    </div>
  </div>
);

// Helper component for the table rows
const TableRow = ({ id, date, amount, status }) => {
  let statusClasses = '';
  let statusText = status;

  if (status === 'Approved') {
    statusClasses = 'bg-green-100 text-green-700 font-medium';
  } else if (status === 'Pending') {
    statusClasses = 'bg-red-100 text-red-700 font-medium'; // Matches the red/pink badge in the image
  } else {
    statusClasses = 'bg-gray-100 text-gray-700 font-medium';
  }

  return (
    <tr className="transition-colors duration-200 border-b border-gray-100 hover:bg-gray-50">
      <td className="px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap">{id}</td>
      <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{date}</td>
      <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{amount}</td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`px-3 py-1 inline-flex text-xs leading-5 rounded-full ${statusClasses}`}>
          {statusText}
        </span>
      </td>
      <td className="px-6 py-4 text-sm font-medium whitespace-nowrap">
        <button className="text-blue-600 hover:text-blue-800">View File</button>
      </td>
      <td className="px-6 py-4 text-sm font-medium whitespace-nowrap">
        <button className="text-gray-600 hover:text-gray-900">Edit File</button>
      </td>
    </tr>
  );
};

function ViewHistory() {
  return (
    <div className="min-h-screen p-5 bg-gray-50">
      <div className="w-full p-8 mx-auto bg-white shadow-xl rounded-2xl">
        
        {/* Top Header Section (Title, Search, Profile) */}
        <div className="flex items-center justify-between pb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            My Quotation History,
          </h1>
          
          <div className="flex items-center space-x-4">
            {/* Search Input */}
            <div className="relative">
              <input
                className="w-64 py-2 pl-10 pr-4 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="text"
                placeholder="Search..."
              />
              <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
            </div>

            {/* User Profile */}
            <div className="flex items-center space-x-2">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">User profile</p>
                <p className="text-xs text-gray-500">user</p>
              </div>
              <img
                className="object-cover w-10 h-10 border-2 border-red-500 rounded-full"
                src="https://via.placeholder.com/40" // Placeholder image
                alt="Profile"
              />
            </div>
          </div>
        </div>

        {/* --- */}

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {summaryCards.map((card, index) => (
            // Applying the white card style directly
            <div key={index} className="p-5 bg-white border border-gray-200 shadow-sm rounded-xl">
              <div className="flex items-start space-x-4">
                {/* Icon Circle */}
                <div className={`p-2 rounded-full border-2 ${card.iconColor === 'text-blue-500' ? 'border-blue-100 bg-blue-50' : card.iconColor === 'text-green-500' ? 'border-green-100 bg-green-50' : 'border-red-100 bg-red-50'}`}>
                  <card.icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
                <div className='flex flex-col'>
                  <p className="text-4xl font-bold text-gray-900">{card.value}</p>
                  <p className="text-sm text-gray-500">{card.subtitle}</p>
                </div>
              </div>
              <h2 className="mt-4 text-lg font-semibold text-gray-800">{card.title}</h2>
            </div>
          ))}
        </div>
        
        {/* --- */}

        {/* Quotation History Table */}
        <div className="mt-8 overflow-x-auto bg-white border border-gray-200 shadow-md rounded-xl">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                {['Quotation ID', 'Date', 'Amount', 'Status', 'Action', 'Edit'].map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-6 py-3 text-xs font-semibold tracking-wider text-left text-gray-500 uppercase"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {quotationData.map((quotation, index) => (
                <TableRow
                  key={index}
                  id={quotation.id}
                  date={quotation.date}
                  amount={quotation.amount}
                  status={quotation.status}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ViewHistory;