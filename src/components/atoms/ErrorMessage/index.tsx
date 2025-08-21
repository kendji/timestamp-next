import React from 'react';

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => (
  <div className="flex items-center gap-1">
    <p className="text-dark-red text-sm font-bold">＊</p>
    <p className="text-left text-dark-red text-sm font-bold">{message}</p>
  </div>
);

export default ErrorMessage;
