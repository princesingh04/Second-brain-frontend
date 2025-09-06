import React, { ReactElement } from "react";

export function SidebarItem({text, icon}: {
    text: string;
    icon: ReactElement;
}) {
    return (
        <div className="flex items-center text-gray-700 py-3 px-3 cursor-pointer hover:bg-gray-50 rounded-lg transition-all duration-200 group">
            <div className="pr-3 text-gray-500 group-hover:text-gray-700">
                {icon}
            </div>
            <div className="font-medium">
                {text}
            </div>
        </div>
    );
}