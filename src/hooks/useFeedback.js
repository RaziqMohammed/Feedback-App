import { useState, useEffect, useCallback } from 'react';

const API_URL = 'http://localhost:4000/feedback';

export function useFeedback() {
    const [feedback, setFeedback] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch all feedback
    const fetchFeedback = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(API_URL + '?_sort=id&_order=desc'); // Fetch latest first
            if (!response.ok) {
                throw new Error('Failed to fetch feedback');
            }
            const data = await response.json();
            setFeedback(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    // Add new feedback
    const addFeedback = useCallback(async (newFeedback) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newFeedback),
            });

            if (!response.ok) {
                throw new Error('Failed to post feedback');
            }

            const savedFeedback = await response.json();
            // Optimistically update or fetch again. Fetching again ensures sync and sort.
            await fetchFeedback();
            return true; // Success
        } catch (err) {
            setError(err.message);
            return false;
        } finally {
            setLoading(false);
        }
    }, [fetchFeedback]);

    // Initial fetch
    useEffect(() => {
        fetchFeedback();
    }, [fetchFeedback]);

    return {
        feedback,
        loading,
        error,
        addFeedback,
        fetchFeedback,
    };
}
