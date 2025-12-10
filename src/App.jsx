import React, { useMemo } from 'react';
import { useFeedback } from './hooks/useFeedback';
import { FeedbackForm } from './components/FeedbackForm';
import { FeedbackList } from './components/FeedbackList';

function App() {
  const { feedback, loading, error, addFeedback } = useFeedback();

  // Derived state using useMemo
  const stats = useMemo(() => {
    const total = feedback.length;
    if (total === 0) return { average: 0, total: 0 };

    const sum = feedback.reduce((acc, curr) => acc + curr.rating, 0);
    const average = (sum / total).toFixed(1);

    return { average, total };
  }, [feedback]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Feedback Collection</h1>
        <p>We value your opinion.</p>
      </header>

      {error && <div className="error-banner">Error: {error}. Check if json-server is running.</div>}

      <main className="main-content">
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total Reviews</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.average}</span>
            <span className="stat-label">Average Rating</span>
          </div>
        </div>

        <div className="content-grid">
          <section className="form-section">
            <FeedbackForm onAddFeedback={addFeedback} loading={loading} />
          </section>

          <section className="list-section">
            <FeedbackList feedback={feedback} />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
