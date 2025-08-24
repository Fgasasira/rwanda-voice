
import React from 'react';

interface LoginProps {
  onLogin: (isAnonymous: boolean) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="flex items-center justify-center" style={{ minHeight: 'calc(100vh - 200px)'}}>
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-xl">
        <div className="text-center">
            <h1 className="text-3xl font-bold text-rwanda-blue">Welcome to Rwanda Voice</h1>
            <p className="mt-2 text-gray-600">Your platform to connect with policymakers.</p>
        </div>
        <div className="flex flex-col space-y-4">
            <button 
                onClick={() => onLogin(false)}
                className="w-full px-4 py-3 font-semibold text-white bg-rwanda-blue rounded-lg shadow-md hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rwanda-blue transition duration-300 ease-in-out"
            >
                Login with National ID
            </button>
            <button 
                onClick={() => onLogin(true)}
                className="w-full px-4 py-3 font-semibold text-rwanda-blue bg-gray-200 rounded-lg shadow-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition duration-300 ease-in-out"
            >
                Continue Anonymously
            </button>
        </div>
        <p className="text-xs text-center text-gray-500">
            Your data is protected under Rwandan data protection laws. Anonymous submissions are not traceable.
        </p>
      </div>
    </div>
  );
};

export default Login;
