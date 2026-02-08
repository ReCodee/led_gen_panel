import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/admin.css';

function AdminDashboard() {
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [selectedService, setSelectedService] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    fetchLeads();
  }, [navigate]);

  const fetchLeads = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/leads');
      const data = await response.json();
      setLeads(data);
      setFilteredLeads(data);
    } catch (err) {
      console.error('Error fetching leads:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const service = e.target.value;
    setSelectedService(service);

    if (service === '') {
      setFilteredLeads(leads);
    } else {
      const filtered = leads.filter(lead => lead.serviceType === service);
      setFilteredLeads(filtered);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>Lead Management</h2>
          <div className="stats-card">
            <h3>Total Leads</h3>
            <p>{filteredLeads.length}</p>
          </div>
        </div>

        <div className="filter-section">
          <label>Filter by Service Type:</label>
          <select value={selectedService} onChange={handleFilterChange}>
            <option value="">All Services</option>
            <option value="Web Development">Web Development</option>
            <option value="Mobile App">Mobile App</option>
            <option value="SEO">SEO</option>
            <option value="Digital Marketing">Digital Marketing</option>
          </select>
        </div>

        <div className="leads-table">
          {loading ? (
            <div className="no-leads">Loading...</div>
          ) : filteredLeads.length === 0 ? (
            <div className="no-leads">No leads found</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Service Type</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead._id}>
                    <td>{lead.name}</td>
                    <td>{lead.email}</td>
                    <td>{lead.phone}</td>
                    <td>{lead.serviceType}</td>
                    <td>{formatDate(lead.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
