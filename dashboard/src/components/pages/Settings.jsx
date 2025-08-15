import React, { useState } from 'react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('company');
  const [settings, setSettings] = useState({
    companyName: 'Business Dashboard Inc.',
    companyEmail: 'contact@businessdashboard.com',
    companyPhone: '+1-555-0100',
    companyAddress: '123 Business St, Suite 100, City, State 12345',
    currency: 'USD',
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    language: 'English',
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    invoicePrefix: 'INV',
    purchasePrefix: 'PO',
    quotationPrefix: 'QT',
    taxRate: 8.5,
    paymentTerms: '30 days'
  });

  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', designation: 'Administrator', contact: '+1 (555) 123-4567', email: 'john@example.com', role: 'Admin', status: 'Active' }
  ]);

  const [newUser, setNewUser] = useState({
    name: '',
    designation: '',
    contact: '',
    email: '',
    role: 'User',
    accessDate: ''
  });

  const [showAddUserModal, setShowAddUserModal] = useState(false);
  
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [invoiceSettings, setInvoiceSettings] = useState({
    shopName: 'Business Dashboard Inc.',
    shopLogo: null,
    shopContact: '123 Business St, Suite 100\nCity, State 12345\nPhone: +1-555-0100\nEmail: contact@businessdashboard.com',
    shopGST: 'GST123456789',
    bankDetails: 'Bank Name: ABC Bank\nAccount Number: 1234567890\nIFSC Code: ABCD0123456\nBranch: Main Branch',
    invoiceNumberFormat: 'INV-{YYYY}-{MM}-{###}',
    invoiceDateFormat: 'DD/MM/YYYY',
    customerNameRequired: true,
    productNameRequired: true,
    hsnCodeRequired: true,
    productQuantityRequired: true,
    ratePerQuantityRequired: true,
    taxForProductRequired: true,
    mrpWithGSTRequired: true,
    discountDetailsRequired: false,
    totalPriceRequired: true,
    totalAmountInWordsRequired: true,
    termsAndConditions: 'Payment is due within 30 days from the date of invoice.\nGoods once sold cannot be returned.\nSubject to local jurisdiction only.'
  });

  const invoiceTemplates = [
    { id: 1, name: 'Classic Template', preview: 'template1.png', description: 'Simple and professional layout' },
    { id: 2, name: 'Modern Template', preview: 'template2.png', description: 'Clean and contemporary design' },
    { id: 3, name: 'Elegant Template', preview: 'template3.png', description: 'Sophisticated business style' },
    { id: 4, name: 'Colorful Template', preview: 'template4.png', description: 'Vibrant and eye-catching' },
    { id: 5, name: 'Minimal Template', preview: 'template5.png', description: 'Clean and minimalistic' }
  ];

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = () => {
    console.log('Settings saved:', settings);
    alert('Settings saved successfully!');
  };

  const handleInvoiceSettingChange = (key, value) => {
    setInvoiceSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveInvoiceSettings = () => {
    console.log('Invoice settings saved:', invoiceSettings);
    alert('Invoice settings saved successfully!');
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    const user = {
      id: users.length + 1,
      name: newUser.name,
      designation: newUser.designation,
      contact: newUser.contact,
      email: newUser.email,
      role: newUser.role,
      status: 'Active'
    };
    setUsers([...users, user]);
    setNewUser({ name: '', designation: '', contact: '', email: '', role: 'User', accessDate: '' });
    setShowAddUserModal(false);
  };

  const renderCompanySettings = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Company Information */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Company Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
            <input
              type="text"
              value={settings.companyName}
              onChange={(e) => handleSettingChange('companyName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={settings.companyEmail}
              onChange={(e) => handleSettingChange('companyEmail', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
            <input
              type="tel"
              value={settings.companyPhone}
              onChange={(e) => handleSettingChange('companyPhone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
            <textarea
              value={settings.companyAddress}
              onChange={(e) => handleSettingChange('companyAddress', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows="3"
            />
          </div>
        </div>
      </div>

      {/* Regional Settings */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Regional Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
            <select
              value={settings.currency}
              onChange={(e) => handleSettingChange('currency', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="INR">INR - Indian Rupee</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
            <select
              value={settings.timezone}
              onChange={(e) => handleSettingChange('timezone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="America/New_York">Eastern Time</option>
              <option value="America/Chicago">Central Time</option>
              <option value="America/Denver">Mountain Time</option>
              <option value="America/Los_Angeles">Pacific Time</option>
              <option value="Europe/London">London Time</option>
              <option value="Asia/Kolkata">India Time</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
            <select
              value={settings.dateFormat}
              onChange={(e) => handleSettingChange('dateFormat', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
            <select
              value={settings.language}
              onChange={(e) => handleSettingChange('language', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="English">English</option>
              <option value="Spanish">Spanish</option>
              <option value="French">French</option>
              <option value="German">German</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Notification Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-900">Email Notifications</label>
              <p className="text-sm text-gray-500">Receive notifications via email</p>
            </div>
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-900">SMS Notifications</label>
              <p className="text-sm text-gray-500">Receive notifications via SMS</p>
            </div>
            <input
              type="checkbox"
              checked={settings.smsNotifications}
              onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-900">Push Notifications</label>
              <p className="text-sm text-gray-500">Receive push notifications in browser</p>
            </div>
            <input
              type="checkbox"
              checked={settings.pushNotifications}
              onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
            />
          </div>
        </div>
      </div>

      {/* Business Settings */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Business Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Prefix</label>
            <input
              type="text"
              value={settings.invoicePrefix}
              onChange={(e) => handleSettingChange('invoicePrefix', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Purchase Order Prefix</label>
            <input
              type="text"
              value={settings.purchasePrefix}
              onChange={(e) => handleSettingChange('purchasePrefix', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tax Rate (%)</label>
            <input
              type="number"
              step="0.1"
              value={settings.taxRate}
              onChange={(e) => handleSettingChange('taxRate', parseFloat(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Payment Terms</label>
            <select
              value={settings.paymentTerms}
              onChange={(e) => handleSettingChange('paymentTerms', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="15 days">15 days</option>
              <option value="30 days">30 days</option>
              <option value="45 days">45 days</option>
              <option value="60 days">60 days</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInvoiceSettings = () => (
    <div className="space-y-6">
      {/* Invoice Templates */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Invoice Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {invoiceTemplates.map((template) => (
            <div
              key={template.id}
              className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                selectedTemplate === template.id
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedTemplate(template.id)}
            >
              <div className="aspect-[3/4] bg-gray-100 rounded mb-3 flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h4 className="font-medium text-sm text-gray-900">{template.name}</h4>
              <p className="text-xs text-gray-500 mt-1">{template.description}</p>
              {selectedTemplate === template.id && (
                <div className="mt-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    Selected
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Sample Invoice Preview */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Sample Invoice Preview</h3>
        <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
          <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow-sm">
            {/* Invoice Header */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="w-16 h-16 bg-indigo-500 rounded flex items-center justify-center mb-2">
                  <span className="text-white font-bold text-lg">LOGO</span>
                </div>
                <h2 className="text-xl font-bold text-gray-900">{invoiceSettings.shopName}</h2>
                <div className="text-sm text-gray-600 whitespace-pre-line">{invoiceSettings.shopContact}</div>
                <div className="text-sm text-gray-600">GST: {invoiceSettings.shopGST}</div>
              </div>
              <div className="text-right">
                <h1 className="text-2xl font-bold text-gray-900">INVOICE</h1>
                <div className="text-sm text-gray-600 mt-2">
                  <div>Invoice No: INV-2024-01-001</div>
                  <div>Date: 15/01/2024</div>
                </div>
              </div>
            </div>

            {/* Customer Details */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Bill To:</h3>
              <div className="text-sm text-gray-600">
                <div>Sample Customer Name</div>
                <div>123 Customer Street</div>
                <div>City, State 12345</div>
                <div>customer@email.com</div>
              </div>
            </div>

            {/* Invoice Items */}
            <div className="mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2">Product</th>
                    <th className="text-left py-2">HSN</th>
                    <th className="text-right py-2">Qty</th>
                    <th className="text-right py-2">Rate</th>
                    <th className="text-right py-2">Tax</th>
                    <th className="text-right py-2">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-2">Sample Product 1</td>
                    <td className="py-2">1234</td>
                    <td className="text-right py-2">2</td>
                    <td className="text-right py-2">₹500.00</td>
                    <td className="text-right py-2">18%</td>
                    <td className="text-right py-2">₹1,180.00</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2">Sample Product 2</td>
                    <td className="py-2">5678</td>
                    <td className="text-right py-2">1</td>
                    <td className="text-right py-2">₹800.00</td>
                    <td className="text-right py-2">18%</td>
                    <td className="text-right py-2">₹944.00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Invoice Totals */}
            <div className="flex justify-end mb-6">
              <div className="w-64">
                <div className="flex justify-between py-1 text-sm">
                  <span>Subtotal:</span>
                  <span>₹1,300.00</span>
                </div>
                <div className="flex justify-between py-1 text-sm">
                  <span>GST (18%):</span>
                  <span>₹234.00</span>
                </div>
                <div className="flex justify-between py-1 text-sm">
                  <span>Discount:</span>
                  <span>-₹50.00</span>
                </div>
                <div className="flex justify-between py-2 font-bold text-lg border-t border-gray-200">
                  <span>Total:</span>
                  <span>₹2,124.00</span>
                </div>
                <div className="text-xs text-gray-600 mt-2">
                  Amount in words: Two Thousand One Hundred Twenty Four Rupees Only
                </div>
              </div>
            </div>

            {/* Bank Details */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Bank Details:</h3>
              <div className="text-sm text-gray-600 whitespace-pre-line">{invoiceSettings.bankDetails}</div>
            </div>

            {/* Terms and Conditions */}
            <div className="border-t border-gray-200 pt-4">
              <h3 className="font-semibold text-gray-900 mb-2">Terms & Conditions:</h3>
              <div className="text-xs text-gray-600 whitespace-pre-line">{invoiceSettings.termsAndConditions}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Invoice Format Settings */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-medium text-gray-900">Invoice Format Settings</h3>
          <button
            onClick={handleSaveInvoiceSettings}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Save Invoice Settings
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Shop Details */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Shop Information</h4>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Shop Name</label>
              <input
                type="text"
                value={invoiceSettings.shopName}
                onChange={(e) => handleInvoiceSettingChange('shopName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Shop Logo</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex text-sm text-gray-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                      <span>Upload a file</span>
                      <input type="file" className="sr-only" accept="image/*" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Shop Contact Details</label>
              <textarea
                value={invoiceSettings.shopContact}
                onChange={(e) => handleInvoiceSettingChange('shopContact', e.target.value)}
                rows="4"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Shop GST Number</label>
              <input
                type="text"
                value={invoiceSettings.shopGST}
                onChange={(e) => handleInvoiceSettingChange('shopGST', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bank Details</label>
              <textarea
                value={invoiceSettings.bankDetails}
                onChange={(e) => handleInvoiceSettingChange('bankDetails', e.target.value)}
                rows="4"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Invoice Format */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Invoice Format</h4>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Number Format</label>
              <input
                type="text"
                value={invoiceSettings.invoiceNumberFormat}
                onChange={(e) => handleInvoiceSettingChange('invoiceNumberFormat', e.target.value)}
                placeholder="INV-{YYYY}-{MM}-{###}"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <p className="text-xs text-gray-500 mt-1">Use &#123;YYYY&#125; for year, &#123;MM&#125; for month, &#123;###&#125; for sequence number</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Date Format</label>
              <select
                value={invoiceSettings.invoiceDateFormat}
                onChange={(e) => handleInvoiceSettingChange('invoiceDateFormat', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>

            {/* Required Fields */}
            <div>
              <h5 className="font-medium text-gray-900 mb-3">Required Fields</h5>
              <div className="space-y-2">
                {[
                  { key: 'customerNameRequired', label: 'Customer Name' },
                  { key: 'productNameRequired', label: 'Product Name' },
                  { key: 'hsnCodeRequired', label: 'HSN Code' },
                  { key: 'productQuantityRequired', label: 'Product Quantity' },
                  { key: 'ratePerQuantityRequired', label: 'Rate per Quantity' },
                  { key: 'taxForProductRequired', label: 'Tax for Particular Product' },
                  { key: 'mrpWithGSTRequired', label: 'MRP with GST' },
                  { key: 'discountDetailsRequired', label: 'Discount Details' },
                  { key: 'totalPriceRequired', label: 'Total Price (Taxable amount + GST)' },
                  { key: 'totalAmountInWordsRequired', label: 'Total Amount in Words' }
                ].map((field) => (
                  <div key={field.key} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{field.label}</span>
                    <input
                      type="checkbox"
                      checked={invoiceSettings[field.key]}
                      onChange={(e) => handleInvoiceSettingChange(field.key, e.target.checked)}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Terms and Conditions</label>
              <textarea
                value={invoiceSettings.termsAndConditions}
                onChange={(e) => handleInvoiceSettingChange('termsAndConditions', e.target.value)}
                rows="4"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUserSettings = () => (
    <div className="space-y-6">
      {/* Add New User Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">Add New User</h3>
          <button
            onClick={() => setShowAddUserModal(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add User
          </button>
        </div>
        
        <form onSubmit={handleAddUser} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">User Name</label>
            <input
              type="text"
              placeholder="Enter user name"
              value={newUser.name}
              onChange={(e) => setNewUser({...newUser, name: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Designation</label>
            <input
              type="text"
              placeholder="Enter designation"
              value={newUser.designation}
              onChange={(e) => setNewUser({...newUser, designation: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Contact Number</label>
            <input
              type="tel"
              placeholder="+1 (555) 123-4567"
              value={newUser.contact}
              onChange={(e) => setNewUser({...newUser, contact: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Mail ID</label>
            <input
              type="email"
              placeholder="user@example.com"
              value={newUser.email}
              onChange={(e) => setNewUser({...newUser, email: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role for Access</label>
            <select
              value={newUser.role}
              onChange={(e) => setNewUser({...newUser, role: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select Role</option>
              <option value="Admin">Administrator</option>
              <option value="Manager">Manager</option>
              <option value="User">User</option>
              <option value="Viewer">Viewer</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Access Date</label>
            <input
              type="date"
              placeholder="dd-mm-yyyy"
              value={newUser.accessDate}
              onChange={(e) => setNewUser({...newUser, accessDate: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </form>
      </div>

      {/* Existing Users Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Existing Users</h3>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Designation</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8">
                        <div className="h-8 w-8 bg-indigo-500 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-white">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.designation}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.contact}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-indigo-600 hover:text-indigo-900 mr-3">Edit</button>
                    <button className="text-red-600 hover:text-red-900">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Settings</h1>
          <p className="text-gray-600">Manage your company information and user access</p>
        </div>
        {activeTab === 'company' && (
          <button
            onClick={handleSave}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Save Changes
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('company')}
            className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'company'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            Company Settings
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'users'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
            </svg>
            User Settings
          </button>
          <button
            onClick={() => setActiveTab('invoice')}
            className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'invoice'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Invoice Settings
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'company' && renderCompanySettings()}
      {activeTab === 'users' && renderUserSettings()}
      {activeTab === 'invoice' && renderInvoiceSettings()}
    </div>
  );
};

export default Settings;