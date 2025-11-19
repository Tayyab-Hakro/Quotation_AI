import React from 'react';
import { BiNotification, BiDollarCircle, BiCheckCircle, BiXCircle, BiUser, BiFilterAlt } from 'react-icons/bi';
import { PiRowsFill } from 'react-icons/pi';
import { IoSearchOutline } from 'react-icons/io5';

// Mock data for the table
const clientData = [
  { name: 'James Carter', company: 'Granite Solutions', phone: '+1 202 555 0143', status: 'Approved', date: '11-02-2025', amount: '$100' },
  { name: 'James Carter', company: 'Granite Solutions', phone: '+1 202 555 0143', status: 'Rejected', date: '11-02-2025', amount: '$100' },
  { name: 'James Carter', company: 'Granite Solutions', phone: '+1 202 555 0143', status: 'Approved', date: '11-02-2025', amount: '$100' },
  { name: 'James Carter', company: 'Granite Solutions', phone: '+1 202 555 0143', status: 'Rejected', date: '11-02-2025', amount: '$100' },
  { name: 'James Carter', company: 'Granite Solutions', phone: '+1 202 555 0143', status: 'Approved', date: '11-02-2025', amount: '$100' },
  { name: 'James Carter', company: 'Granite Solutions', phone: '+1 202 555 0143', status: 'Rejected', date: '11-02-2025', amount: '$100' },
  { name: 'James Carter', company: 'Granite Solutions', phone: '+1 202 555 0143', status: 'Approved', date: '11-02-2025', amount: '$100' },
];

// Helper component for the Metric Cards
const MetricCard = ({ icon: Icon, title, value, percentage, color }) => (
  <div className="flex flex-col justify-between p-4 bg-white rounded-lg shadow-sm" style={{ borderLeft: `4px solid ${color}` }}>
    <div className="flex items-center space-x-3">
      <div className={`text-xl p-2 rounded-full`} style={{ color: color, backgroundColor: `${color}1A` }}>
        <Icon />
      </div>
      <div className="font-medium text-gray-500">{title}</div>
    </div>
    <div className="mt-4">
      <div className="text-3xl font-bold text-gray-800">{value}</div>
      <div className={`text-sm mt-1`} style={{ color: color }}>
        <span className="font-semibold">{percentage}</span> vs last week
      </div>
    </div>
  </div>
);

// Helper component for the Status badge
const StatusBadge = ({ status }) => {
  const baseStyle = "px-3 py-1 text-xs font-semibold rounded-full";
  let style;

  switch (status) {
    case 'Approved':
      style = `${baseStyle} text-green-700 bg-green-100`;
      break;
    case 'Rejected':
      style = `${baseStyle} text-red-700 bg-red-100`;
      break;
    default:
      style = `${baseStyle} text-gray-700 bg-gray-100`;
  }

  return <span className={style}>{status}</span>;
};


function AdminClient() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      {/* Header and User Info */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Client List</h1>
          <p className="text-gray-500">Manage and track all your clients</p>
        </div>
        <div className="flex items-center space-x-4">
          <BiNotification className="text-2xl text-gray-500 cursor-pointer" />
          <div className="flex items-center justify-center w-10 h-10 bg-gray-200 rounded-full">
            <PiRowsFill className="text-xl text-gray-700" />
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-10 h-10 font-bold text-white bg-orange-400 rounded-full">
              B
            </div>
            <div>
              <p className="text-sm font-semibold">Brown Martin</p>
              <p className="text-xs text-gray-500">Business Owner</p>
            </div>
          </div>
        </div>
      </div>

      {/* --- */}

      {/* Metric Cards Section */}
      <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-4">
        <MetricCard
          icon={BiUser}
          title="Total Clients"
          value="05"
          percentage="+2%"
          color="#3B82F6" // Blue
        />
        <MetricCard
          icon={BiCheckCircle}
          title="Approved Quotation"
          value="05"
          percentage="+2%"
          color="#10B981" // Green
        />
        <MetricCard
          icon={BiXCircle}
          title="Reject Quotation"
          value="01"
          percentage="+2%"
          color="#EF4444" // Red
        />
        <MetricCard
          icon={BiDollarCircle}
          title="Total Value"
          value="$99"
          percentage="+2%"
          color="#6366F1" // Indigo/Purple
        />
      </div>

      {/* --- */}

      {/* Filter and Search Section */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <button className="flex items-center p-2 space-x-1 text-sm text-gray-700 bg-white border rounded-lg hover:bg-gray-50">
            <BiFilterAlt />
            <span>Filter</span>
          </button>
          <div className="flex items-center p-2 space-x-1 text-sm bg-gray-100 border rounded-lg">
            <span className="font-medium">Clients:</span>
            <span className="bg-white rounded-full px-2 py-0.5 flex items-center space-x-1">
              <span>Smith Jones</span>
              <span className="text-gray-500 cursor-pointer">x</span>
            </span>
          </div>
          <div className="flex items-center p-2 space-x-1 text-sm bg-gray-100 border rounded-lg">
            <span className="font-medium">Status:</span>
            <span className="bg-white rounded-full px-2 py-0.5 flex items-center space-x-1">
              <span>Approved</span>
              <span className="text-gray-500 cursor-pointer">x</span>
            </span>
          </div>
        </div>
        <div className="relative">
          <IoSearchOutline className="absolute text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
          <input
            type="text"
            placeholder="Search..."
            className="w-64 py-2 pl-10 pr-4 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* --- */}

      {/* Client List Table */}
      <div className="overflow-hidden bg-white rounded-lg shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {['Client Name', 'Company name', 'Phone Number', 'Status', 'Date', 'Amount'].map((header) => (
                <th
                  key={header}
                  className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {clientData.map((client, index) => (
              <tr key={index}>
                <td className="px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap">{client.name}</td>
                <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{client.company}</td>
                <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{client.phone}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={client.status} />
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{client.date}</td>
                <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{client.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* --- */}

        {/* Footer Pagination/Display */}
        <div className="flex items-center justify-between p-4 text-sm text-gray-600 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <span>Show</span>
            <select className="p-1 border rounded-md">
              <option>10</option>
              <option>20</option>
            </select>
            <span>Result</span>
          </div>
          <div>
            Off <span className="font-semibold">800</span> Result
          </div>
          <a href="#" className="font-medium text-blue-600 hover:text-blue-800">
            See More
          </a>
        </div>
      </div>
    </div>
  );
}

export default AdminClient;