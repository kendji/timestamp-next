import React, { useEffect } from 'react';
import { Check } from 'lucide-react';

interface ToastProps {
    message: string;
    duration?: number;
    onClose: () => void;
}

const SaveSuccessToast: React.FC<ToastProps> = ({
    message = "保存されました",
    duration = 3000,
    onClose
}) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    return (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 z-50">
            <div className="bg-green-600 text-white px-6 py-4 rounded-md shadow-md flex items-center min-w-max whitespace-nowrap">
                <div className="mr-4 relative">
                    <div className="h-12 w-12 rounded-full bg-green-600 flex items-center justify-center">
                        <div className="h-10 w-10 rounded-full border-2 border-white flex items-center justify-center">
                            <Check className="h-6 w-6 text-white" />
                        </div>
                    </div>
                </div>
                <span className="text-xl font-medium">{message}</span>
            </div>
        </div>
    );
};

export default SaveSuccessToast;