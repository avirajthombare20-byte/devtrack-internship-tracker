
import { useEffect, useState } from 'react';
import './App.css';

const API = 'http://localhost:5000/api/applications';
const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offered', 'Rejected'];
const EMPTY_FORM = {
  company: '',
  role: '',
  applicationDate: '',
  status: 'Applied',
  notes: '',
};

function App() {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);


  useEffect(() => {
  const fetchApplications = async () => {
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error('Unable to load applications');
      const result = await res.json();
      setApplications(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchApplications();
}, []);

  const total = applications.length;
  const interviews = applications.filter(a => a.status === 'Interview').length;
  const offers = applications.filter(a => a.status === 'Offered').length;
  const rejections = applications.filter(a => a.status === 'Rejected').length;

  const filteredApplications = applications.filter(app => {
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filter === 'All' || app.status === filter;
    return matchesSearch && matchesStatus;
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');

    if (!form.company.trim() || !form.role.trim() || !form.applicationDate) {
      setError('Please complete all required fields.');
      return;
    }

    try {
      const res = await fetch(
        editingId ? `${API}/${editingId}` : API,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...form,
            company: form.company.trim(),
            role: form.role.trim(),
            notes: form.notes.trim(),
          }),
        }
      );

      const result = await res.json();
      if (!res.ok) throw new Error(result.message || 'Unable to save application.');

      if (editingId) {
        setApplications(prev =>
          prev.map(app => app._id === editingId ? result.data : app)
        );
      } else {
        setApplications(prev => [result.data, ...prev]);
      }

      closeForm();
    } catch (err) {
      setError(err.message);
    }
  };

  const editApplication = app => {
    setForm({
      company: app.company,
      role: app.role,
      applicationDate: app.applicationDate.slice(0, 10),
      status: app.status,
      notes: app.notes || '',
    });
    setEditingId(app._id);
    setShowForm(true);
    setError('');
  };

  const deleteApplication = async id => {
    if (!window.confirm('Delete this application?')) return;

    try {
      const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
      const result = await res.json();
      if (!res.ok) throw new Error(result.message || 'Delete failed.');
      setApplications(prev => prev.filter(app => app._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const closeForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setShowForm(false);
    setError('');
  };

  return (
    <div className="app">
      <header className="dashboard-header">
        <h1>DevTrack Internship Dashboard</h1>
        <button className="add-button" onClick={() => {
          closeForm();
          setShowForm(true);
        }}>
          + Add Application
        </button>
      </header>

      <main className="cards">
        <Card title="Total Applications" value={total} />
        <Card title="Interviews" value={interviews} />
        <Card title="Offers" value={offers} />
        <Card title="Rejections" value={rejections} />
      </main>

      {showForm && (
        <form className="add-form" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Edit Application' : 'Add Application'}</h2>

          {error && <p className="form-error">{error}</p>}

          <div className="form-grid">
            <label>Company
              <input name="company" value={form.company} onChange={handleChange} required />
            </label>
            <label>Role
              <input name="role" value={form.role} onChange={handleChange} required />
            </label>
            <label>Application Date
              <input type="date" name="applicationDate" value={form.applicationDate} onChange={handleChange} required />
            </label>
            <label>Status
              <select name="status" value={form.status} onChange={handleChange}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label className="form-notes">Notes
              <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} />
            </label>
          </div>

          <div className="form-actions">
            <button type="submit">{editingId ? 'Update Application' : 'Save Application'}</button>
            <button type="button" onClick={closeForm}>Cancel</button>
          </div>
        </form>
      )}

      {!showForm && error && <p className="form-error">{error}</p>}

      <section className="applications-section">
        <h2>Your Applications</h2>

        <div className="filters">
          <input
            placeholder="Search company or role..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="All">All Statuses</option>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        {loading ? <p>Loading applications...</p> :
          filteredApplications.length === 0 ? (
            <p>No matching applications found.</p>
          ) : (
            <div className="application-list">
              {filteredApplications.map(app => (
                <article className="application-item" key={app._id}>
                  <div>
                    <h3>{app.company}</h3>
                    <p>{app.role}</p>
                    <p>Date: {app.applicationDate.slice(0, 10)}</p>
                    <p>Status: <strong>{app.status}</strong></p>
                    {app.notes && <p>Notes: {app.notes}</p>}
                  </div>
                  <div className="application-actions">
                    <button type="button" onClick={() => editApplication(app)}>Edit</button>
                    <button type="button" onClick={() => deleteApplication(app._id)}>Delete</button>
                  </div>
                </article>
              ))}
            </div>
          )}
      </section>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{value}</p>
    </div>
  );
}

export default App;
