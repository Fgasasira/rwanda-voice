
import React, { useState, useEffect, useCallback } from 'react';
import { Feedback, User, View, Topic, Sentiment, AIAnalysisResult } from './types';
import { getOfflineFeedback, saveFeedbackOffline, clearOfflineFeedback } from './services/offlineService';
import { analyzeFeedback } from './services/geminiService';
import Header from './components/Header';
import Login from './components/Login';
import FeedbackHub from './components/FeedbackHub';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<View>(View.FEEDBACK_HUB);
  const [feedbackList, setFeedbackList] = useState<Feedback[]>([]);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [syncMessage, setSyncMessage] = useState<string>('');
  
  const handleLogin = (isAnonymous: boolean) => {
    if (isAnonymous) {
      setUser({ id: 'anonymous', name: 'Anonymous Citizen' });
    } else {
      // In a real app, this would involve a proper auth flow
      setUser({ id: 'RW00123456', name: 'Jean-Claude' });
    }
  };

  const handleLogout = () => {
    setUser(null);
  };

  const syncOfflineFeedback = useCallback(async () => {
    if (!isOnline) {
      setSyncMessage('You are offline. Feedback will be analyzed and synced when you reconnect.');
      return;
    }
    
    const offlineItems = getOfflineFeedback();
    if (offlineItems.length === 0) {
      setSyncMessage('All feedback is up to date.');
      return;
    }

    setIsLoading(true);
    setSyncMessage(`Syncing ${offlineItems.length} offline submission(s)...`);
    
    const syncedItems: Feedback[] = [...feedbackList];

    for (const item of offlineItems) {
      try {
        const analysis = await analyzeFeedback(item.content);
        const analyzedItem: Feedback = {
          ...item,
          sentiment: analysis.sentiment,
          summary: analysis.summary,
          isUrgent: analysis.isUrgent,
          // If AI suggests a more accurate topic, we can use it.
          // For now, we keep the user's selected topic.
        };
        syncedItems.unshift(analyzedItem);
      } catch (error) {
        console.error("Failed to analyze feedback:", error);
        // Keep the item in the list without AI analysis for now, with default values
        const unanalyzedItem: Feedback = {
          ...item,
          sentiment: Sentiment.NEUTRAL,
          summary: "AI analysis failed. Will be re-attempted later.",
          isUrgent: false,
        };
        syncedItems.unshift(unanalyzedItem); 
      }
    }
    
    setFeedbackList(syncedItems);
    clearOfflineFeedback();
    setIsLoading(false);
    setSyncMessage(`Successfully synced ${offlineItems.length} item(s).`);
    setTimeout(() => setSyncMessage(''), 3000);
  }, [isOnline, feedbackList]);


  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      syncOfflineFeedback();
    };
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    // Initial sync check
    syncOfflineFeedback();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [syncOfflineFeedback]);

  const handleAddFeedback = async (content: string, topic: Topic) => {
    setIsLoading(true);
    const newFeedback: Omit<Feedback, 'sentiment' | 'summary' | 'isUrgent'> = {
      id: `fb-${Date.now()}`,
      author: user?.name ?? 'Anonymous',
      content,
      topic,
      timestamp: new Date().toISOString(),
      upvotes: 0,
      comments: [],
    };

    if (isOnline) {
      try {
        const analysis: AIAnalysisResult = await analyzeFeedback(content);
        const fullyAnalyzedFeedback: Feedback = {
            ...newFeedback,
            ...analysis
        };
        setFeedbackList(prev => [fullyAnalyzedFeedback, ...prev]);
        setSyncMessage('Feedback submitted and analyzed successfully!');
      } catch (error) {
        console.error("Error analyzing feedback online, saving for offline sync:", error);
        saveFeedbackOffline(newFeedback);
        setSyncMessage('Could not connect to AI service. Feedback saved offline.');
      }
    } else {
      saveFeedbackOffline(newFeedback);
      setSyncMessage('You are offline. Feedback saved and will be submitted upon reconnection.');
    }
    setIsLoading(false);
    setTimeout(() => setSyncMessage(''), 3000);
  };
  
  const renderContent = () => {
    if (!user) {
      return <Login onLogin={handleLogin} />;
    }
    switch (currentView) {
      case View.FEEDBACK_HUB:
        return <FeedbackHub 
                  feedbackList={feedbackList} 
                  onAddFeedback={handleAddFeedback}
                  isLoading={isLoading} 
               />;
      case View.DASHBOARD:
        return <Dashboard feedbackList={feedbackList} />;
      default:
        return <FeedbackHub 
                  feedbackList={feedbackList} 
                  onAddFeedback={handleAddFeedback}
                  isLoading={isLoading} 
               />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header 
        user={user}
        currentView={currentView}
        onViewChange={setCurrentView}
        onLogout={handleLogout}
        isOnline={isOnline}
      />
      <main className="container mx-auto p-4 md:p-6">
        {syncMessage && (
          <div className={`p-3 mb-4 rounded-lg text-center text-white ${isOnline && !isLoading ? 'bg-rwanda-green' : 'bg-rwanda-blue'}`}>
            {syncMessage}
          </div>
        )}
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
