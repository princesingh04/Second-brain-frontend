import React from "react";

interface SearchBarProps {
    searchTerm: string;
    onSearchChange: (term: string) => void;
    onFilterChange: (filter: string) => void;
    currentFilter: string;
}

export function SearchBar({ searchTerm, onSearchChange, onFilterChange, currentFilter }: SearchBarProps) {
    const filters = [
        { value: "all", label: "All Content" },
        { value: "twitter", label: "Twitter" },
        { value: "youtube", label: "YouTube" },
        { value: "web", label: "Web" }
    ];

    return (
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
            {/* Search Input */}
            <div className="flex-1">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input
                        type="text"
                        placeholder="Search your content..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                </div>
            </div>

            {/* Filter Dropdown */}
            <div className="sm:w-48">
                <select
                    value={currentFilter}
                    onChange={(e) => onFilterChange(e.target.value)}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                    {filters.map((filter) => (
                        <option key={filter.value} value={filter.value}>
                            {filter.label}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}
