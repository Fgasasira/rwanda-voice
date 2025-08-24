
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Feedback, Sentiment, Topic } from '../types';

interface DashboardProps {
  feedbackList: Feedback[];
}

const Dashboard: React.FC<DashboardProps> = ({ feedbackList }) => {

  const { sentimentData, topicData, urgentFeedbacks, totalSubmissions } = useMemo(() => {
    const sentimentCounts = {
      [Sentiment.POSITIVE]: 0,
      [Sentiment.NEGATIVE]: 0,
      [Sentiment.NEUTRAL]: 0,
    };
    const topicCounts: { [key in Topic]?: number } = {};

    feedbackList.forEach(fb => {
      sentimentCounts[fb.sentiment]++;
      topicCounts[fb.topic] = (topicCounts[fb.topic] || 0) + 1;
    });

    const sentimentData = [
      { name: 'Positive', count: sentimentCounts.Positive, fill: '#2E8B57' },
      { name: 'Neutral', count: sentimentCounts.Neutral, fill: '#6B7280' },
      { name: 'Negative', count: sentimentCounts.Negative, fill: '#EF4444' },
    ];

    const topicData = Object.entries(topicCounts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);
        
    const urgentFeedbacks = feedbackList.filter(fb => fb.isUrgent).slice(0, 5);

    return { sentimentData, topicData, urgentFeedbacks, totalSubmissions: feedbackList.length };
  }, [feedbackList]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <h3 className="text-lg font-medium text-gray-500">Total Submissions</h3>
            <p className="text-4xl font-bold text-rwanda-blue mt-2">{totalSubmissions}</p>
        </div>
         <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <h3 className="text-lg font-medium text-gray-500">Positive Feedback</h3>
            <p className="text-4xl font-bold text-rwanda-green mt-2">{sentimentData.find(d => d.name === 'Positive')?.count ?? 0}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <h3 className="text-lg font-medium text-gray-500">Urgent Issues</h3>
            <p className="text-4xl font-bold text-red-500 mt-2">{urgentFeedbacks.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Sentiment Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sentimentData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Feedback by Topic</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topicData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="name" width={100} />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#20509E" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Priority Issues Overview</h3>
        {urgentFeedbacks.length > 0 ? (
           <div className="space-y-4">
            {urgentFeedbacks.map(fb => (
                <div key={fb.id} className="p-4 border border-red-200 bg-red-50 rounded-lg">
                    <div className="flex justify-between items-center">
                        <span className="font-semibold text-red-800">{fb.topic}</span>
                        <span className="text-xs text-red-600">{new Date(fb.timestamp).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-gray-700 mt-2 italic">"{fb.summary}"</p>
                    <button className="text-sm font-semibold text-rwanda-blue hover:underline mt-3">View & Respond</button>
                </div>
            ))}
           </div>
        ) : (
            <p className="text-gray-500">No urgent issues detected at this time.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
