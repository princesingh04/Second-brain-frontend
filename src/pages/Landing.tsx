import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { Logo } from "../icons/Logo";
import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";

export function Landing() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
            {/* Header */}
            <div className="flex justify-between items-center p-6">
                <div className="flex items-center">
                    <div className="pr-3 text-purple-600">
                        <Logo />
                    </div>
                    <h1 className="text-2xl font-semibold text-gray-800">Brainly</h1>
                </div>
                <Button 
                    onClick={() => navigate("/signin")} 
                    variant="secondary" 
                    text="Sign In" 
                    startIcon={<></>}
                />
            </div>

            {/* Hero Section */}
            <div className="flex flex-col lg:flex-row items-center justify-center px-6 py-16 max-w-6xl mx-auto">
                <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                        Build Your
                        <span className="text-purple-600 block">Learning Brain</span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                        Collect, organize, and share your favorite learning content from Twitter, YouTube, and the web. 
                        Create your personal knowledge base and inspire others.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Button 
                            onClick={() => navigate("/signup")} 
                            variant="primary" 
                            text="Start Building" 
                            fullWidth={false}
                            startIcon={<></>}
                        />
                        <Button 
                            onClick={() => navigate("/signin")} 
                            variant="secondary" 
                            text="Sign In" 
                            fullWidth={false}
                            startIcon={<></>}
                        />
                    </div>
                </div>

                {/* Feature Cards */}
                <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                            <TwitterIcon />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Twitter Content</h3>
                        <p className="text-gray-600">Save insightful tweets and threads for future reference</p>
                    </div>
                    
                    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                        <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                            <YoutubeIcon />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">YouTube Videos</h3>
                        <p className="text-gray-600">Curate educational videos and tutorials</p>
                    </div>
                    
                    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Share & Discover</h3>
                        <p className="text-gray-600">Share your brain with others and discover new content</p>
                    </div>
                    
                    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Organize</h3>
                        <p className="text-gray-600">Keep your learning content organized and accessible</p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="text-center py-8 text-gray-500">
                <p>© 2024 Brainly. Build your learning brain today.</p>
            </div>
        </div>
    );
}
