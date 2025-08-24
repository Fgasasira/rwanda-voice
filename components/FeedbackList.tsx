
import React from 'react';
import { Feedback } from '../types';
import FeedbackItem from './FeedbackItem';

interface FeedbackListProps {
  feedbackList: Feedback[];
}

const FeedbackList: React.FC<FeedbackListProps> = ({ feedbackList }) => {
  if (feedbackList.length === 0) {
    return (
      <div className="text-center p-10 bg-white rounded-lg shadow-lg">
        <h3 className="text-xl font-semibold text-gray-700">No Feedback Yet</h3>
        <p className="text-gray-500 mt-2">Be the first to share your voice and contribute to national development!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {feedbackList.map((feedback) => (
        <FeedbackItem key={feedback.id} feedback={feedback} />
      ))}
    </div>
  );
};

export default FeedbackList;
