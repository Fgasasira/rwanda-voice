
import React, { useState } from 'react';
import { Feedback, Sentiment } from '../types';

interface FeedbackItemProps {
  feedback: Feedback;
}

const SentimentBadge: React.FC<{ sentiment: Sentiment }> = ({ sentiment }) => {
    const sentimentStyles = {
        [Sentiment.POSITIVE]: 'bg-green-100 text-green-800',
        [Sentiment.NEGATIVE]: 'bg-red-100 text-red-800',
        [Sentiment.NEUTRAL]: 'bg-gray-100 text-gray-800',
    };
    return (
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${sentimentStyles[sentiment]}`}>
            {sentiment}
        </span>
    );
};

const FeedbackItem: React.FC<FeedbackItemProps> = ({ feedback }) => {
    const [upvotes, setUpvotes] = useState(feedback.upvotes);

    return (
        <div className="bg-white p-5 rounded-lg shadow-md border-l-4" style={{ borderColor: feedback.isUrgent ? '#EF4444' : '#20509E' }}>
            <div className="flex justify-between items-start">
                <div>
                    <span className="text-sm font-semibold text-rwanda-blue">{feedback.topic}</span>
                    <p className="text-xs text-gray-500">by {feedback.author} on {new Date(feedback.timestamp).toLocaleDateString()}</p>
                </div>
                {feedback.isUrgent && <span className="px-3 py-1 text-sm font-bold text-white bg-red-500 rounded-full">URGENT</span>}
            </div>
            
            <p className="text-gray-800 my-4">{feedback.content}</p>

            {feedback.summary && (
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 mt-4">
                  <h4 className="font-semibold text-sm text-gray-700">AI Analysis</h4>
                  <p className="text-sm text-gray-600 italic mt-1">"{feedback.summary}"</p>
                  <div className="mt-2">
                    <SentimentBadge sentiment={feedback.sentiment}/>
                  </div>
              </div>
            )}
            
            <div className="flex items-center justify-start space-x-6 mt-4 pt-4 border-t border-gray-200">
                <button 
                    onClick={() => setUpvotes(v => v + 1)}
                    className="flex items-center space-x-2 text-gray-600 hover:text-rwanda-blue transition-colors duration-200"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333V17a1 1 0 001 1h8a1 1 0 001-1v-6.667a2.25 2.25 0 00-.75-1.666l-3.42-2.565A2.25 2.25 0 0011.25 6V3.5a1.5 1.5 0 00-3 0V6a2.25 2.25 0 00-.75 1.667L6 10.333z" />
                    </svg>
                    <span>{upvotes} Upvotes</span>
                </button>
                 <button className="flex items-center space-x-2 text-gray-600 hover:text-rwanda-blue transition-colors duration-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.08-3.242A8.905 8.905 0 012 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM4.416 14.532a6.953 6.953 0 003.584 1.468 6.953 6.953 0 003.584-1.468A6.953 6.953 0 0014 10.947a6.953 6.953 0 00-2.416-3.585 6.953 6.953 0 00-3.584-1.468A6.953 6.953 0 004.416 9.48a6.953 6.953 0 00-.001 1.468 6.953 6.953 0 000 3.584z" clipRule="evenodd" />
                    </svg>
                    <span>{feedback.comments.length} Comments</span>
                </button>
            </div>
        </div>
    );
};

export default FeedbackItem;
