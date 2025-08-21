'use client';

import { useEffect, useState } from 'react';

interface ToastMessageProps {
    message: string;
}

const ToastMessage: React.FC<ToastMessageProps> = ({ message }) => {
    const [show, setShow] = useState(true);

    useEffect(() => {
        // 3秒後に非表示に
        const timer = setTimeout(() => setShow(false), 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div
            className={`fixed top-5 right-5 z-50 px-6 py-3 rounded-lg text-white font-semibold bg-green-600 shadow-lg transition-opacity duration-1000 ease-in-out ${show ? 'opacity-100' : 'opacity-0'
                }`}
        >
            ✅ {message}
        </div>
    );
};

export default ToastMessage;
