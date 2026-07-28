import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import SalesOverview from './components/SalesDashboard/SalesOverview';
import CustomerSegmentTab from './components/CustomerSegmentation/CustomerSegmentTab';
import HrAttritionTab from './components/HrAttrition/HrAttritionTab';
import DatasetViewer from './components/DataManagement/DatasetViewer';

import { mockSalesData } from './data/salesData';
import { mockCustomerData } from './data/customerData';
import { mockHrData } from './data/hrData';

export default function App() {
  const [activeTab, setActiveTab] = useState('sales');

  // Shared Datasets
  const [salesData, setSalesData] = useState(mockSalesData);
  const [customerData, setCustomerData] = useState(mockCustomerData);
  const [hrData, setHrData] = useState(mockHrData);

  const handleResetData = () => {
    setSalesData(mockSalesData);
    setCustomerData(mockCustomerData);
    setHrData(mockHrData);
  };

  return (
    <div className="app-layout">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Workspace Area */}
      <div className="main-content">
        <Header activeTab={activeTab} onResetData={handleResetData} />

        <main style={{ flex: 1, overflowY: 'auto' }}>
          {activeTab === 'sales' && <SalesOverview salesData={salesData} />}
          {activeTab === 'customer' && (
            <CustomerSegmentTab
              customerData={customerData}
              salesData={salesData}
              hrData={hrData}
            />
          )}
          {activeTab === 'hr' && <HrAttritionTab hrData={hrData} />}
          {activeTab === 'data' && (
            <DatasetViewer
              salesData={salesData}
              setSalesData={setSalesData}
              customerData={customerData}
              setCustomerData={setCustomerData}
              hrData={hrData}
              setHrData={setHrData}
            />
          )}
        </main>
      </div>
    </div>
  );
}
