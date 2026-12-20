
import { useEffect, useState } from 'react';
import './App.css';

const API = 'http://localhost:5000/api/applications';

const STATUSES = [
  'Applied',
  'Assessment',
  'Interview',
  'Offered',
  'Rejected',
];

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
  const interviews = applications.filter(
    app => app.status === 'Interview'
  ).length;
  const offers = applications.filter(
    app => app.status === 'Offered'
  ).length;
  const rejections = applications.filter(
    app => app.status === 'Rejected'
  ).length;

  const filteredApplications = applications.filter(app => {
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filter === 'All' || app.status === filter;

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

      if (!res.ok) {
        throw new Error(result.message || 'Unable to save application.');
      }

      if (editingId) {
        setApplications(prev =>
          prev.map(app =>
            app._id === editingId ? result.data : app
          )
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
      const res = await fetch(`${API}/${id}`, {
        method: 'DELETE',
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || 'Delete failed.');
      }

      setApplications(prev =>
        prev.filter(app => app._id !== id)
      );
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
        <div className="brand">
          <div className="brand-mark">D</div>
          <div>
            <p className="brand-name">DevTrack</p>
            <p className="brand-subtitle">
              Your career journey, organised.
            </p>
          </div>
        </div>

        <button
          className="add-button"
          onClick={() => {
            closeForm();
            setShowForm(true);
          }}
        >
          <span className="button-plus">+</span>
          Add Application
        </button>
      </header>

      <main>
        <section className="welcome-section">
          <div className="welcome-content">
            <span className="eyebrow">YOUR CAREER DASHBOARD</span>
            <h1>Stay on top of your opportunities.</h1>
            <p className="welcome-description">
              Track applications, monitor progress and keep your
              internship search organised in one place.
            </p>
          </div>
          <div className="welcome-decoration" aria-hidden="true">
            <span>✦</span>
            <span>↗</span>
          </div>
        </section>

        <section className="stats-section">
          <div className="section-heading stats-heading">
            <div>
              <h2>Overview</h2>
              <p className="section-description">
                A snapshot of your application progress.
              </p>
            </div>
          </div>

          <div className="cards">
            <Card title="Total Applications" value={total} type="total" />
            <Card title="Interviews" value={interviews} type="interviews" />
            <Card title="Offers Received" value={offers} type="offers" />
            <Card title="Rejections" value={rejections} type="rejections" />
          </div>
        </section>

        {showForm && (
          <form className="add-form" onSubmit={handleSubmit}>
            <div className="form-title-row">
              <div>
                <span className="eyebrow">APPLICATION DETAILS</span>
                <h2>{editingId ? 'Edit Application' : 'Add New Application'}</h2>
              </div>
              <button
                type="button"
                className="close-form-button"
                onClick={closeForm}
                aria-label="Close form"
              >
                ×
              </button>
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="form-grid">
              <label>
                Company *
                <input
                  name="company"
                  placeholder="Enter company name"
                  value={form.company}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Role *
                <input
                  name="role"
                  placeholder="e.g. Software Developer Intern"
                  value={form.role}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Application Date *
                <input
                  type="date"
                  name="applicationDate"
                  value={form.applicationDate}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  {STATUSES.map(status => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </label>

              <label className="form-notes">
                Notes
                <textarea
                  name="notes"
                  placeholder="Add interview details, reminders or other notes..."
                  value={form.notes}
                  onChange={handleChange}
                  rows={3}
                />
              </label>
            </div>

            <div className="form-actions">
              <button type="submit">
                {editingId ? 'Update Application' : 'Save Application'}
              </button>
              <button type="button" onClick={closeForm}>
                Cancel
              </button>
            </div>
          </form>
        )}

        {!showForm && error && (
          <p className="form-error">{error}</p>
        )}

        <section className="applications-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">YOUR RECORDS</span>
              <h2>Applications</h2>
              <p className="section-description">
                Manage and monitor your internship applications.
              </p>
            </div>

            <span className="application-count">
              {filteredApplications.length}{' '}
              {filteredApplications.length === 1 ? 'record' : 'records'}
            </span>
          </div>

          <div className="filters">
            <div className="search-wrapper">
              <span aria-hidden="true">⌕</span>
              <input
                placeholder="Search company or role..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                aria-label="Search company or role"
              />
            </div>

            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
              aria-label="Filter by application status"
            >
              <option value="All">All Statuses</option>
              {STATUSES.map(status => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </div>

          {loading ? (
            <p className="empty-state">Loading applications...</p>
          ) : filteredApplications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">✦</div>
              <h3>No applications found</h3>
              <p>
                {applications.length === 0
                  ? 'Add your first application to start tracking your progress.'
                  : 'Try changing your search or status filter.'}
              </p>
            </div>
          ) : (
            <div className="application-list">
              {filteredApplications.map(app => (
                <article className="application-item" key={app._id}>
                  <div className="application-details">
                    <h3>{app.company}</h3>
                    <p className="application-role">{app.role}</p>

                    <p>
                      Applied on:{' '}
                      {new Date(app.applicationDate).toLocaleDateString(
                        'en-IN',
                        {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        }
                      )}
                    </p>

                    <p className="application-status">
                      Status:{' '}
                      <span
                        className={`status-badge status-${app.status.toLowerCase()}`}
                      >
                        {app.status}
                      </span>
                    </p>

                    {app.notes && <p>Notes: {app.notes}</p>}
                  </div>

                  <div className="application-actions">
                    <button
                      type="button"
                      onClick={() => editApplication(app)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteApplication(app._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="dashboard-footer">
        <span>DevTrack</span>
        <span>Stay organised. Keep moving forward.</span>
      </footer>
    </div>
  );
}

function Card({ title, value, type }) {
  return (
    <div className={`card card-${type}`}>
      <div className="card-top">
        <h2>{title}</h2>
        <span className="card-indicator" aria-hidden="true" />
      </div>
      <p>{value}</p>
    </div>
  );
}

export default App;
