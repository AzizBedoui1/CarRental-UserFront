import React, { useState, useEffect } from 'react';
import { FileDown, FileText, Calendar, Car } from 'lucide-react';
import API from '../../api/axios';

import '../../styles/pages/profile/MyContracts.css';

const MyContracts = () => {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContracts = async () => {
      try {
        const { data } = await API.get('/contracts/my-contrats');
        setContracts(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load contracts");
        setLoading(false);
      }
    };

    fetchContracts();
  }, []);

  const handleDownload = async (contractId) => {
    try {
      // Important: Use responseType 'blob' for file downloads
      const response = await API.get(`/contrats/${contractId}/download`, {
        responseType: 'blob',
      });

      // Create a URL for the blob and trigger download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Contract-${contractId}.pdf`);
      document.body.appendChild(link);
      link.click();
      
      // Clean up
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert("Error downloading PDF");
    }
  };

  if (loading) return <div className="loader">Loading contracts...</div>;
  if (error) return <div className="error-msg">{error}</div>;

  return (
    <div className="contracts-page">
      <div className="page-header">
        <h2>My Rental Contracts</h2>
        <p>View and download your official rental agreements.</p>
      </div>

      {contracts.length === 0 ? (
        <div className="empty-state">
          <FileText size={48} />
          <p>No contracts found yet. Contracts are generated after payment.</p>
        </div>
      ) : (
        <div className="contracts-list">
          {contracts.map((contract) => (
            <div key={contract._id} className="contract-card">
              <div className="contract-info">
                <div className="contract-main">
                  <Car size={20} />
                  <h3>{contract.reservation?.car?.brand} {contract.reservation?.car?.model}</h3>
                </div>
                
                <div className="contract-details">
                  <div className="detail">
                    <Calendar size={16} />
                    <span>
                      {new Date(contract.startDate).toLocaleDateString()} - {new Date(contract.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="detail">
                    <span className="label">Total Paid:</span>
                    <span className="value">{contract.totalAmount} DT</span>
                  </div>
                </div>
              </div>

              <button 
                className="btn-download"
                onClick={() => handleDownload(contract._id)}
              >
                <FileDown size={18} />
                <span>Download PDF</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyContracts;