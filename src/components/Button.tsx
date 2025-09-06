import React, { ReactElement } from "react";

interface ButtonProps {
    variant: "primary" | "secondary";
    text: string;
    startIcon: ReactElement;
    onClick?: () => void;
    fullWidth?: boolean;
    loading?: boolean;
}

const variantClasses = {
    "primary": "bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl",
    "secondary": "bg-purple-200 hover:bg-purple-300 text-purple-600 border border-purple-300",
};

const defaultStyles = "px-6 py-3 rounded-lg font-medium flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

export function Button({variant, text, startIcon, onClick, fullWidth, loading}: ButtonProps) {
    return (
        <button 
            onClick={onClick} 
            className={`${variantClasses[variant]} ${defaultStyles} ${fullWidth ? "w-full" : ""}`} 
            disabled={loading}
        >
            {loading ? (
                <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                    Loading...
                </div>
            ) : (
                <>
                    {startIcon && <div className="mr-2">{startIcon}</div>}
                    {text}
                </>
            )}
        </button>
    );
}