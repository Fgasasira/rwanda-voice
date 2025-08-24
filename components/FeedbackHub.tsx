
import React from 'react';
import { Feedback, Topic } from '../types';
import FeedbackForm from './FeedbackForm';
import FeedbackList from './FeedbackList';

interface FeedbackHubProps {
  feedbackList: Feedback[];
  onAddFeedback: (content: string, topic: Topic) => void;
  isLoading: boolean;
}

const FeedbackHub: React.FC<FeedbackHubProps> = ({ feedbackList, onAddFeedback, isLoading }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <FeedbackForm onAddFeedback={onAddFeedback} isLoading={isLoading} />
      </div>
      <div className="lg:col-span-2">
        <FeedbackList feedbackList={feedbackList} />
      </div>
    </div>
  );
};

export default FeedbackHub;
