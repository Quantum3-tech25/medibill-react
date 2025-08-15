import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Login from './components/auth/Login/Login';
import Signup from './components/auth/Signup/Signup';
import ForgotPassword from './components/auth/ForgotPassword/ForgotPassword';
import Items from './components/pages/Items';
import Purchase from './components/pages/Purchase';
import Sales from './components/pages/Sales';
import SalesInvoices from './components/pages/SalesInvoices';
import CreateSalesInvoice from './components/pages/CreateSalesInvoice';
import Quotation from './components/pages/Quotation';
import CreateQuotation from './components/pages/CreateQuotation';
import PaymentIn from './components/pages/PaymentIn';
import CreatePaymentIn from './components/pages/CreatePaymentIn';
import SalesReturn from './components/pages/SalesReturn';
import CreateSalesReturn from './components/pages/CreateSalesReturn';
import CreditNote from './components/pages/CreditNote';
import CreateCreditNote from './components/pages/CreateCreditNote';
import DeliveryChallan from './components/pages/DeliveryChallan';
import CreateDeliveryChallan from './components/pages/CreateDeliveryChallan';
import ProformaInvoice from './components/pages/ProformaInvoice';
import CreateProformaInvoice from './components/pages/CreateProformaInvoice';
import PurchaseInvoices from './components/pages/PurchaseInvoices';
import CreatePurchaseInvoice from './components/pages/CreatePurchaseInvoice';
import PaymentOut from './components/pages/PaymentOut';
import CreatePaymentOut from './components/pages/CreatePaymentOut';
import PurchaseReturn from './components/pages/PurchaseReturn';
import CreatePurchaseReturn from './components/pages/CreatePurchaseReturn';
import Invoice from './components/pages/Invoice';
import Settings from './components/pages/Settings';
import UserSettings from './components/pages/UserSettings';
import Vendors from './components/pages/Vendors';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // Check if user is already authenticated
    const authStatus = localStorage.getItem('isAuthenticated');
    const sessionId = localStorage.getItem('sessionId');
    return authStatus === 'true' && !!sessionId;
  });

  if (!isAuthenticated) {
    return (
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </Router>
    );
  }

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Header setIsAuthenticated={setIsAuthenticated} />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 p-6 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/items" element={<Items />} />
              <Route path="/purchase" element={<Purchase />} />
              <Route path="/sales" element={<Sales />} />
          <Route path="/sales/invoices" element={<SalesInvoices />} />
          <Route path="/sales/invoices/create" element={<CreateSalesInvoice />} />
          <Route path="/sales/quotation" element={<Quotation />} />
          <Route path="/sales/quotation/create" element={<CreateQuotation />} />
          <Route path="/sales/payment-in" element={<PaymentIn />} />
          <Route path="/sales/payment-in/create" element={<CreatePaymentIn />} />
          <Route path="/sales/return" element={<SalesReturn />} />
          <Route path="/sales/return/create" element={<CreateSalesReturn />} />
          <Route path="/sales/credit-note" element={<CreditNote />} />
          <Route path="/sales/credit-note/create" element={<CreateCreditNote />} />
          <Route path="/sales/delivery-challan" element={<DeliveryChallan />} />
          <Route path="/sales/delivery-challan/create" element={<CreateDeliveryChallan />} />
          <Route path="/sales/proforma-invoice" element={<ProformaInvoice />} />
          <Route path="/sales/proforma-invoice/create" element={<CreateProformaInvoice />} />
          <Route path="/purchase/invoices" element={<PurchaseInvoices />} />
          <Route path="/purchase/invoices/create" element={<CreatePurchaseInvoice />} />
          <Route path="/purchase/payment-out" element={<PaymentOut />} />
          <Route path="/purchase/payment-out/create" element={<CreatePaymentOut />} />
          <Route path="/purchase/return" element={<PurchaseReturn />} />
          <Route path="/purchase/return/create" element={<CreatePurchaseReturn />} />
              <Route path="/invoice" element={<Invoice />} />
              <Route path="/vendors" element={<Vendors />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/user-settings" element={<UserSettings />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;