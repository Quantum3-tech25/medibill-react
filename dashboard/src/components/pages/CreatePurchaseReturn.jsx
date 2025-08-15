import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreatePurchaseReturn = () => {
  const navigate = useNavigate();
  const [returnData, setReturnData] = useState({
    returnNo: '1',
    returnDate: '13 Aug 2025',
    originalInvoice: '',
    partyName: '',
    returnType: 'Credit Note'
  });

  const [items, setItems] = useState([]);

  const [totals, setTotals] = useState({
    subtotal: 0,
    discount: 0,
    taxableAmount: 0,
    totalAmount: 0
  });

  const handleAddItem = () => {
    const newItem = {
      id: items.length + 1,
      name: '',
      description: '',
      hsn: '',
      qty: 1,
      unit: 'PCS',
      price: 0,
      discount: 0,
      tax: 0,
      amount: 0
    };
    setItems([...items, newItem]);
  };

  const handleItemChange = (id, field, value) => {
    const updatedItems = items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        if (field === 'qty' || field === 'price' || field === 'discount') {
          const qty = field === 'qty' ? value : item.qty;
          const price = field === 'price' ? value : item.price;
          const discount = field === 'discount' ? value : item.discount;
          updatedItem.amount = (qty * price) - (qty * price * discount / 100);
        }
        return updatedItem;
      }
      return item;
    });
    setItems(updatedItems);
  };

  const handleDeleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleSave = () => {
    console.log('Purchase Return saved:', { returnData, items, totals });
    alert('Purchase Return saved successfully!');
    navigate('/purchase/return');
  };

  const handleBack = () => {
    navigate('/purchase/return');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <button
            onClick={handleBack}
            className="mr-4 p-2 text-gray-600 hover:text-gray-800"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-2xl font-semibold text-gray-800">Create Purchase Return</h1>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>
          <button className="flex items-center px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Settings
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Save Return
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm">
        {/* Return Details */}
        <div className="p-6 border-b border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Party Selection */}
            <div className="lg:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-3">Return To</label>
              <div className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center">
                <button className="text-blue-600 font-medium">+ Select Party</button>
              </div>
            </div>

            {/* Return Details */}
            <div className="lg:col-span-2 space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Return No:</label>
                  <input
                    type="text"
                    value={returnData.returnNo}
                    onChange={(e) => setReturnData({...returnData, returnNo: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Return Date:</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={returnData.returnDate}
                      onChange={(e) => setReturnData({...returnData, returnDate: e.target.value})}
                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Original Invoice:</label>
                  <input
                    type="text"
                    value={returnData.originalInvoice}
                    onChange={(e) => setReturnData({...returnData, originalInvoice: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Select Invoice"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Return Type:</label>
                <select
                  value={returnData.returnType}
                  onChange={(e) => setReturnData({...returnData, returnType: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Credit Note">Credit Note</option>
                  <option value="Cash Refund">Cash Refund</option>
                  <option value="Exchange">Exchange</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 text-sm font-medium text-gray-700">NO</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-700">ITEMS</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-700">HSN</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-700">QTY</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-700">PRICE/ITEM (₹)</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-700">DISCOUNT</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-700">TAX</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-700">AMOUNT (₹)</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-700"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100">
                    <td className="py-4 text-sm">{item.id}</td>
                    <td className="py-4">
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => handleItemChange(item.id, 'name', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <textarea
                          placeholder="Enter Description (optional)"
                          value={item.description}
                          onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                          rows="2"
                        />
                      </div>
                    </td>
                    <td className="py-4">
                      <input
                        type="text"
                        value={item.hsn}
                        onChange={(e) => handleItemChange(item.id, 'hsn', e.target.value)}
                        className="w-20 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </td>
                    <td className="py-4">
                      <div className="flex items-center space-x-1">
                        <input
                          type="number"
                          value={item.qty}
                          onChange={(e) => handleItemChange(item.id, 'qty', parseInt(e.target.value) || 0)}
                          className="w-16 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <span className="text-sm text-gray-500">{item.unit}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <input
                        type="number"
                        value={item.price}
                        onChange={(e) => handleItemChange(item.id, 'price', parseFloat(e.target.value) || 0)}
                        className="w-24 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </td>
                    <td className="py-4">
                      <div className="flex items-center space-x-1">
                        <input
                          type="number"
                          value={item.discount}
                          onChange={(e) => handleItemChange(item.id, 'discount', parseFloat(e.target.value) || 0)}
                          className="w-16 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <span className="text-sm text-gray-500">%</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center space-x-1">
                        <input
                          type="number"
                          value={item.tax}
                          onChange={(e) => handleItemChange(item.id, 'tax', parseFloat(e.target.value) || 0)}
                          className="w-16 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <span className="text-sm text-gray-500">(0%)</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center space-x-1">
                        <span className="text-sm">₹</span>
                        <span className="font-medium">{item.amount}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Add Item Button */}
          <button
            onClick={handleAddItem}
            className="mt-4 w-full border-2 border-dashed border-indigo-300 rounded-lg py-4 text-indigo-600 hover:border-indigo-400 hover:bg-indigo-50 transition-colors"
          >
            + Add Item
          </button>

          {/* Totals Section */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left side - Notes and Terms */}
            <div className="space-y-6">
              <div>
                <button className="text-blue-600 text-sm hover:underline">+ Add Notes</button>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">Terms and Conditions</h4>
                  <button className="p-1 text-gray-400 hover:text-gray-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </button>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-600">
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Returned goods once accepted will not be taken back</li>
                    <li>All disputes are subject to [ENTER_YOUR_CITY_NAME] jurisdiction only</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Right side - Totals */}
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span>SUBTOTAL</span>
                <span>₹ {totals.subtotal}</span>
              </div>

              <div>
                <button className="text-blue-600 text-sm hover:underline">+ Add Additional Charges</button>
                <div className="text-right text-sm mt-2">₹ 0</div>
              </div>

              <div className="flex justify-between text-sm">
                <span>Taxable Amount</span>
                <span>₹ {totals.taxableAmount}</span>
              </div>

              <div>
                <button className="text-blue-600 text-sm hover:underline">+ Add Discount</button>
                <div className="text-right text-sm mt-2">- ₹ {totals.discount}</div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Amount</span>
                  <span>₹ {totals.totalAmount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePurchaseReturn;