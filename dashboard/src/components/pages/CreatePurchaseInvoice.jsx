import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreatePurchaseInvoice = () => {
  const navigate = useNavigate();
  const [invoiceData, setInvoiceData] = useState({
    purchaseInvNo: '1',
    purchaseInvDate: '13 Aug 2025',
    originalInvNo: '',
    paymentTerms: '30',
    dueDate: '12 Sep 2025',
    billFrom: ''
  });

  const [items, setItems] = useState([]);

  const [totals, setTotals] = useState({
    subtotal: 0,
    additionalCharges: 0,
    taxableAmount: 0,
    discount: 0,
    totalAmount: 0
  });

  const [paymentAmount, setPaymentAmount] = useState('');
  const [isFullyPaid, setIsFullyPaid] = useState(false);

  const handleAddItem = () => {
    const newItem = {
      id: items.length + 1,
      name: '',
      hsn: '',
      qty: 1,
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

  const handleSave = () => {
    console.log('Purchase Invoice saved:', { invoiceData, items, totals, paymentAmount, isFullyPaid });
    alert('Purchase Invoice saved successfully!');
    navigate('/purchase/invoices');
  };

  const handleBack = () => {
    navigate('/purchase/invoices');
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
          <h1 className="text-2xl font-semibold text-gray-800">Create Purchase Invoice</h1>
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
            <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
              •
            </span>
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Save Purchase Invoice
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm">
        {/* Invoice Details */}
        <div className="p-6 border-b border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Bill From */}
            <div className="lg:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-3">Bill From</label>
              <div className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center">
                <button className="text-blue-600 font-medium">+ Add Party</button>
              </div>
            </div>

            {/* Invoice Details */}
            <div className="lg:col-span-2 space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Purchase Inv No:</label>
                  <input
                    type="text"
                    value={invoiceData.purchaseInvNo}
                    onChange={(e) => setInvoiceData({...invoiceData, purchaseInvNo: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Purchase Inv Date:</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={invoiceData.purchaseInvDate}
                      onChange={(e) => setInvoiceData({...invoiceData, purchaseInvDate: e.target.value})}
                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Original Inv No:</label>
                  <input
                    type="text"
                    value={invoiceData.originalInvNo}
                    onChange={(e) => setInvoiceData({...invoiceData, originalInvNo: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder=""
                  />
                  <button className="mt-1 p-1 text-gray-400 hover:text-gray-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Payment Terms:</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      value={invoiceData.paymentTerms}
                      onChange={(e) => setInvoiceData({...invoiceData, paymentTerms: e.target.value})}
                      className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <span className="text-sm text-gray-500">days</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Due Date:</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={invoiceData.dueDate}
                      onChange={(e) => setInvoiceData({...invoiceData, dueDate: e.target.value})}
                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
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
                  <th className="text-left py-3 text-sm font-medium text-gray-700">ITEMS/SERVICES</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-700">HSN/SAC</th>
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
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => handleItemChange(item.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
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
                      <input
                        type="number"
                        value={item.qty}
                        onChange={(e) => handleItemChange(item.id, 'qty', parseInt(e.target.value) || 0)}
                        className="w-16 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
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
                      <input
                        type="number"
                        value={item.discount}
                        onChange={(e) => handleItemChange(item.id, 'discount', parseFloat(e.target.value) || 0)}
                        className="w-16 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </td>
                    <td className="py-4">
                      <input
                        type="number"
                        value={item.tax}
                        onChange={(e) => handleItemChange(item.id, 'tax', parseFloat(e.target.value) || 0)}
                        className="w-16 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </td>
                    <td className="py-4">
                      <span className="font-medium">₹ {item.amount}</span>
                    </td>
                    <td className="py-4">
                      <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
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

          {/* Barcode Scanner */}
          <div className="mt-4 flex justify-end">
            <button className="flex items-center px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
              Scan Barcode
            </button>
          </div>

          {/* Bottom Section */}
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
                <div className="bg-gray-100 p-4 rounded-lg text-sm text-gray-600">
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Goods once sold will not be taken back or exchanged</li>
                    <li>All disputes are subject to [ENTER_YOUR_CITY_NAME] jurisdiction only</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Right side - Totals */}
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span>SUBTOTAL</span>
                <div className="flex items-center space-x-4">
                  <span>₹ {totals.subtotal}</span>
                  <span>₹ 0</span>
                  <span>₹ 0</span>
                </div>
              </div>

              <div>
                <button className="text-blue-600 text-sm hover:underline">+ Add Additional Charges</button>
                <div className="text-right text-sm mt-2">₹ 0</div>
              </div>

              <div className="flex justify-between text-sm">
                <span>Taxable Amount</span>
                <span>₹ 0</span>
              </div>

              <div>
                <button className="text-blue-600 text-sm hover:underline">+ Add Discount</button>
                <div className="text-right text-sm mt-2">- ₹ 0</div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="autoRound" className="rounded" />
                  <label htmlFor="autoRound" className="text-sm">Auto Round Off</label>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="px-2 py-1 text-sm border rounded">+ Add</button>
                  <select className="text-sm border rounded px-2 py-1">
                    <option>₹</option>
                  </select>
                  <input type="number" defaultValue="0" className="w-16 px-2 py-1 text-sm border rounded" />
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Amount</span>
                  <span className="bg-gray-200 px-4 py-2 rounded">Enter Payment amount</span>
                </div>
              </div>

              {/* Payment Section */}
              <div className="mt-6">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="fullyPaid"
                    checked={isFullyPaid}
                    onChange={(e) => setIsFullyPaid(e.target.checked)}
                    className="rounded mr-2"
                  />
                  <label htmlFor="fullyPaid" className="text-sm text-gray-700">Mark as fully paid</label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePurchaseInvoice;