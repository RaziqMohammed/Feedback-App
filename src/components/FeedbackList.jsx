import React from 'react';

export function FeedbackList({ feedback }) {
    if (!feedback || feedback.length === 0) {
        return (
            <div className="feedback-list-empty">
                <p>No feedback yet. Be the first to share your thoughts!</p>
            </div>
        );
    }

    return (
        <div className="feedback-list-container">
            <h2 className="section-title">Recent Feedback</h2>
            <div className="feedback-grid">
                {feedback.map((item) => (
                    <div key={item.id} className="feedback-card">
                        <div className="feedback-header">
                            <h3 className="feedback-name">{item.name}</h3>
                            <div className="feedback-rating">
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <span
                                        key={index}
                                        className={`star ${index < item.rating ? 'filled' : ''}`}
                                    >
                                        ★
                                    </span>
                                ))}
                            </div>
                        </div>
                        <p className="feedback-comment">"{item.comments}"</p>
                        <span className="feedback-email">{item.email}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
