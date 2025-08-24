
import { Feedback } from '../types';

const OFFLINE_FEEDBACK_KEY = 'rwanda-voice-offline-feedback';

type StoredFeedback = Omit<Feedback, 'sentiment' | 'summary' | 'isUrgent'>;

export const saveFeedbackOffline = (feedback: StoredFeedback): void => {
  try {
    const existingFeedback = getOfflineFeedback();
    const updatedFeedback = [...existingFeedback, feedback];
    localStorage.setItem(OFFLINE_FEEDBACK_KEY, JSON.stringify(updatedFeedback));
  } catch (error) {
    console.error("Could not save feedback to localStorage", error);
  }
};

export const getOfflineFeedback = (): StoredFeedback[] => {
  try {
    const storedData = localStorage.getItem(OFFLINE_FEEDBACK_KEY);
    return storedData ? JSON.parse(storedData) : [];
  } catch (error) {
    console.error("Could not retrieve feedback from localStorage", error);
    return [];
  }
};

export const clearOfflineFeedback = (): void => {
  try {
    localStorage.removeItem(OFFLINE_FEEDBACK_KEY);
  } catch (error) {
    console.error("Could not clear offline feedback from localStorage", error);
  }
};
