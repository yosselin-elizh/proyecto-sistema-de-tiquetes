import React, { useEffect } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const bgColors = {
        success: 'bg-green-50 border-green-200',
        error: 'bg-red-50 border-red-200',
        info: 'bg-blue-50 border-blue-200'
    };

    const textColors = {
        success: 'text-green-800',
        error: 'text-red-800',
        info: 'text-blue-800'
    };

    const icons = {
        success: <CheckCircle className="w-5 h-5 text-green-500" />,
        error: <XCircle className="w-5 h-5 text-red-500" />,
        info: <CheckCircle className="w-5 h-5 text-blue-500" />
    };

    return (
        <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 flex items-center p-4 mb-4 rounded-lg border shadow-lg animate-fade-in-up ${bgColors[type]}`}>
            <div className="flex-shrink-0">
                {icons[type]}
            </div>
            <div className={`ml-3 text-sm font-medium ${textColors[type]}`}>
                {message}
            </div>
            <button
                onClick={onClose}
                className={`ml-auto -mx-1.5 -my-1.5 rounded-lg focus:ring-2 p-1.5 inline-flex h-8 w-8 ${textColors[type]} hover:bg-opacity-20 hover:bg-gray-200`}
            >
                <X className="w-4 h-4" />
            </button>
        </div>
    );
};

export default Toast;
