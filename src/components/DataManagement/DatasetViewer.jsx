import React, { useState } from 'react';
import { Database, Upload, Download, Table, FileSpreadsheet, RefreshCw, CheckCircle2 } from 'lucide-react';
import { exportToExcel } from '../../services/excelService';

export default function DatasetViewer({ salesData, setSalesData, customerData, setCustomerData, hrData, setHrData }) {
  const [activeDataset, setActiveDataset] = useState('sales');
  const [uploadStatus, setUploadStatus] = useState('');

  const getCurrentData = () => {
    switch (activeDataset) {
      case 'sales': return salesData;
      case 'customers': return customerData;
      case 'hr': return hrData;
      default: return [];
    }
  };

  const currentRows = getCurrentData();
  const columns = currentRows.length > 0 ? Object.keys(currentRows[0]) : [];

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const text = evt.target.result;
        const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
        if (lines.length < 2) return;

        const headers = lines[0].split(',').map(h => h.replace(/['"]/g, '').trim());
        const parsedRows = lines.slice(1).map((line, idx) => {
          const vals = line.split(',').map(v => v.replace(/['"]/g, '').trim());
          const rowObj = {};
          headers.forEach((h, i) => {
            const rawVal = vals[i];
            rowObj[h] = !isNaN(rawVal) && rawVal !== '' ? Number(rawVal) : rawVal;
          });
          return rowObj;
        });

        if (activeDataset === 'sales') setSalesData(parsedRows);
        else if (activeDataset === 'customers') setCustomerData(parsedRows);
        else if (activeDataset === 'hr') setHrData(parsedRows);

        setUploadStatus(`Successfully imported ${parsedRows.length} rows into '${activeDataset}' dataset!`);
        setTimeout(() => setUploadStatus(''), 4000);
      } catch (err) {
        setUploadStatus(`Upload Error: ${err.message}`);
      }
    };
    reader.readAsText(file);
  };

  const handleExportCurrent = () => {
    exportToExcel(currentRows, `OmniBI_${activeDataset}_Export`, activeDataset);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '24px' }}>
      
      {/* Selector & Actions */}
      <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            className={activeDataset === 'sales' ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setActiveDataset('sales')}
          >
            Sales Transactions ({salesData.length})
          </button>
          <button
            className={activeDataset === 'customers' ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setActiveDataset('customers')}
          >
            Customer RFM Database ({customerData.length})
          </button>
          <button
            className={activeDataset === 'hr' ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setActiveDataset('hr')}
          >
            HR Attrition Dataset ({hrData.length})
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <label className="btn-secondary" style={{ cursor: 'pointer' }}>
            <Upload size={16} color="#818cf8" /> Custom CSV Import
            <input type="file" accept=".csv" onChange={handleFileUpload} style={{ display: 'none' }} />
          </label>

          <button className="btn-primary btn-emerald" onClick={handleExportCurrent}>
            <Download size={16} /> Export Dataset (.xlsx)
          </button>
        </div>
      </div>

      {uploadStatus && (
        <div style={{ padding: '12px 18px', background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '10px', color: '#34d399', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle2 size={18} /> {uploadStatus}
        </div>
      )}

      {/* Raw Data Table */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Table size={18} color="#6366f1" /> Raw Dataset Inspector ({activeDataset.toUpperCase()})
          </h3>
          <span className="badge badge-indigo">{currentRows.length} Total Records</span>
        </div>

        <div className="table-container" style={{ maxHeight: '520px', overflowY: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                {columns.map((col, i) => (
                  <th key={i}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentRows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {columns.map((col, cIdx) => (
                    <td key={cIdx}>
                      {typeof row[col] === 'number' ? row[col].toLocaleString() : String(row[col] ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
