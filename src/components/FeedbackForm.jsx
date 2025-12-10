import React, { useState } from 'react';

export function FeedbackForm({ onAddFeedback, loading }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        rating: 5,
        comments: '',
    });
    const [successMsg, setSuccessMsg] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === 'rating' ? parseInt(value) : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccessMsg('');

        // Basic validation
        if (!formData.name || !formData.email || !formData.comments) return;

        const success = await onAddFeedback(formData);
        if (success) {
            setSuccessMsg('Thank you for your feedback!');
            setFormData({
                name: '',
                email: '',
                rating: 5,
                comments: '',
            });
            // Clear success message after 3 seconds
            setTimeout(() => setSuccessMsg(''), 3000);
        }
    };

    return (
        <div className="form-container">
            <h2 className="section-title">Submit Feedback</h2>
            <form onSubmit={handleSubmit} className="feedback-form">
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="rating">Rating</label>
                    <div className="rating-select">
                        {[1, 2, 3, 4, 5].map((num) => (
                            <label key={num} className={`rating-option ${formData.rating === num ? 'selected' : ''}`}>
                                <input
                                    type="radio"
                                    name="rating"
                                    value={num}
                                    checked={formData.rating === num}
                                    onChange={handleChange}
                                    className="rating-radio"
                                />
                                {num} ★
                            </label>
                        ))}
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="comments">Comments</label>
                    <textarea
                        id="comments"
                        name="comments"
                        value={formData.comments}
                        onChange={handleChange}
                        required
                        placeholder="Share your thoughts..."
                        rows="4"
                    />
                </div>

                <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit Feedback'}
                </button>

                {successMsg && <div className="success-msg">{successMsg}</div>}
            </form>
        </div>
    );
}
