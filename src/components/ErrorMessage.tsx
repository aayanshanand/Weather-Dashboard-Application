import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="bg-red-500/20 backdrop-blur-md rounded-2xl p-6 border border-red-500/30">
      <div className="flex items-center space-x-2 text-red-200">
        <AlertCircle className="w-6 h-6" />
        <div>
          <h3 className="font-semibold">Error</h3>
          <p className="text-sm">{message}</p>
        </div>
      </div>
    </div>
  );
};