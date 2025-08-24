
import React, { useState } from 'react';
import { Topic } from '../types';
import { TOPICS } from '../constants';

interface FeedbackFormProps {
  onAddFeedback: (content: string, topic: Topic) => void;
  isLoading: boolean;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ onAddFeedback, isLoading }) => {
  const [content, setContent] = useState('');
  const [topic, setTopic] = useState<Topic>(Topic.HEALTH);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim().length < 10) {
      setError('Feedback must be at least 10 characters long.');
      return;
    }
    setError('');
    onAddFeedback(content, topic);
    setContent('');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg sticky top-6">
      <h2 className="text-2xl font-bold mb-4 text-rwanda-blue">Share Your Voice</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="feedback-content" className="block text-sm font-medium text-gray-700 mb-1">
            Your Feedback
          </label>
          <textarea
            id="feedback-content"
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-3 py-2 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rwanda-blue"
            placeholder="Share your opinion, suggestion, or complaint..."
          />
        </div>
        <div>
          <label htmlFor="feedback-topic" className="block text-sm font-medium text-gray-700 mb-1">
            Select a Topic
          </label>
          <select
            id="feedback-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value as Topic)}
            className="w-full px-3 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rwanda-blue"
          >
            {TOPICS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={isLoading || !content.trim()}
          className="w-full px-4 py-3 font-semibold text-white bg-rwanda-green rounded-lg shadow-md hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rwanda-green disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center transition duration-300 ease-in-out"
        >
          {isLoading ? (
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
