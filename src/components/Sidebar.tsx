import React from "react";
import { Logo } from "../icons/Logo";
import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";
import { SidebarItem } from "./SidebarItem";

export function Sidebar() {
    return (
        <div className="h-screen bg-white border-r border-gray-200 w-72 fixed left-0 top-0 shadow-sm">
            {/* Logo Section */}
            <div className="p-6 border-b border-gray-100">
                <div className="flex items-center">
                    <div className="pr-3 text-purple-600">
                        <Logo />
                    </div>
                    <h1 className="text-xl font-semibold text-gray-900">Double Brain</h1>
                </div>
            </div>

            {/* Navigation */}
            <div className="p-4">
                <div className="space-y-2">
                    <SidebarItem text="Twitter" icon={<TwitterIcon />} />
                    <SidebarItem text="YouTube" icon={<YoutubeIcon />} />
                </div>
            </div>

            {/* Footer */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100">
                <div className="text-xs text-gray-500 text-center">
                    Build your learning brain
                </div>
            </div>
        </div>
    );
}