import React from "react";

interface InputProps { 
    placeholder: string; 
    reference?: any;
    type?: string;
}

export function Input({placeholder, reference, type = "text"}: InputProps) {
    return (
        <div className="mb-4">
            <input 
                ref={reference} 
                placeholder={placeholder} 
                type={type}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200" 
            />
        </div>
    );
}