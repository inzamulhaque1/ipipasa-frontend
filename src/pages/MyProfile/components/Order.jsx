import React from 'react';
import { ShoppingBag, Clock, CheckCircle, XCircle, Truck, RefreshCw, Search } from 'lucide-react';

const Order = () => {
  // Sample order data
  const orders = [
    {
      id: '#ORD-78945',
      date: '15 Jun 2023',
      status: 'Delivered',
      statusColor: 'text-green-600',
      statusBg: 'bg-green-50',
      items: 3,
      total: '৳2,450',
      payment: 'bKash',
      tracking: 'DHK-78945632'
    },
    {
      id: '#ORD-78944',
      date: '12 Jun 2023',
      status: 'Shipped',
      statusColor: 'text-blue-600',
      statusBg: 'bg-blue-50',
      items: 5,
      total: '৳3,850',
      payment: 'Cash on Delivery',
      tracking: 'DHK-78945631'
    },
    {
      id: '#ORD-78943',
      date: '10 Jun 2023',
      status: 'Processing',
      statusColor: 'text-yellow-600',
      statusBg: 'bg-yellow-50',
      items: 2,
      total: '৳1,200',
      payment: 'Nagad',
      tracking: 'DHK-78945630'
    },
    {
      id: '#ORD-78942',
      date: '05 Jun 2023',
      status: 'Cancelled',
      statusColor: 'text-red-600',
      statusBg: 'bg-red-50',
      items: 1,
      total: '৳650',
      payment: 'Card',
      tracking: 'DHK-78945629'
    }
  ];

  // Order status counts
  const statusCounts = [
    { name: 'All Orders', value: 24, icon: <ShoppingBag size={18} /> },
    { name: 'Processing', value: 3, icon: <RefreshCw size={18} /> },
    { name: 'Shipped', value: 5, icon: <Truck size={18} /> },
    { name: 'Delivered', value: 15, icon: <CheckCircle size={18} /> },
    { name: 'Cancelled', value: 1, icon: <XCircle size={18} /> }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-1">My Orders</h1>
            <p className="text-gray-600">View and manage your orders</p>
          </div>
          <div className="mt-3 sm:mt-0 relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search orders..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
          </div>
        </div>

        {/* Status Filters */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
          {statusCounts.map((status, index) => (
            <div 
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{status.name}</p>
                  <p className="text-xl font-bold text-gray-800">{status.value}</p>
                </div>
                <div className="text-green-500">
                  {status.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {orders.map((order, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">{order.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${order.statusBg} ${order.statusColor}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.items}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">{order.total}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.payment}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <button className="text-blue-500 hover:text-blue-700 mr-3">View</button>
                      {order.status === 'Processing' && (
                        <button className="text-red-500 hover:text-red-700">Cancel</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="bg-gray-50 px-6 py-3 flex items-center justify-between border-t border-gray-200">
            <div className="flex-1 flex justify-between sm:hidden">
              <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                Previous
              </button>
              <button className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                Next
              </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Showing <span className="font-medium">1</span> to <span className="font-medium">4</span> of{' '}
                  <span className="font-medium">24</span> orders
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    <span className="sr-only">Previous</span>
                    &larr;
                  </button>
                  <button aria-current="page" className="z-10 bg-blue-50 border-blue-500 text-blue-600 relative inline-flex items-center px-4 py-2 border text-sm font-medium">
                    1
                  </button>
                  <button className="bg-white border-gray-300 text-gray-500 hover:bg-gray-50 relative inline-flex items-center px-4 py-2 border text-sm font-medium">
                    2
                  </button>
                  <button className="bg-white border-gray-300 text-gray-500 hover:bg-gray-50 relative inline-flex items-center px-4 py-2 border text-sm font-medium">
                    3
                  </button>
                  <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    <span className="sr-only">Next</span>
                    &rarr;
                  </button>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;