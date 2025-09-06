import React from "react";
import { Tweet } from "react-tweet";
import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";

interface CardProps {
  title: string;
  link: string;
  type: "twitter" | "youtube" | "web";
  onDelete?: () => void;
}

export function Card({ title, link, type, onDelete }: CardProps) {
  const getTypeIcon = () => {
    switch (type) {
      case "twitter":
        return <TwitterIcon />;
      case "youtube":
        return <YoutubeIcon />;
      default:
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
            />
          </svg>
        );
    }
  };

  const getTypeColor = () => {
    switch (type) {
      case "twitter":
        return "bg-blue-100 text-blue-600";
      case "youtube":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  // extract youtube video id
  const getYouTubeId = (url: string) => {
    if (url.includes("youtube.com/watch?v=")) {
      return url.split("v=")[1]?.split("&")[0];
    }
    if (url.includes("youtu.be/")) {
      return url.split("youtu.be/")[1]?.split("?")[0];
    }
    return null;
  };

  // extract tweet id
  const getTweetId = (url: string) => {
    if (url.includes("/status/")) {
      return url.split("/status/")[1]?.split("?")[0];
    }
    if (url.includes("/tweets/")) {
      return url.split("/tweets/")[1]?.split("?")[0];
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden flex flex-col h-[350px]">
      {/* Header */}
      <div className="p-3 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center ${getTypeColor()}`}
            >
              {getTypeIcon()}
            </div>
            <div>
              <h3 className="font-medium text-gray-900 text-sm line-clamp-2">
                {title}
              </h3>
              <p className="text-xs text-gray-500 capitalize">{type}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
            {onDelete && (
              <button
                onClick={onDelete}
                className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                title="Delete content"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content Preview */}
      <div className="p-3 flex-1 flex items-center justify-center">
        {type === "youtube" && (() => {
          const videoId = getYouTubeId(link);
          if (videoId) {
            return (
              <img
                src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                alt="YouTube thumbnail"
                className="w-full h-40 object-cover rounded-lg"
              />
            );
          }
          return (
            <div className="w-full h-40 flex items-center justify-center bg-gray-100 rounded-lg">
              <YoutubeIcon />
            </div>
          );
        })()}

        {type === "twitter" && (() => {
          const tweetId = getTweetId(link);
          if (tweetId) {
            return (
              <div className="overflow-y-auto max-h-40 w-full">
                <Tweet id={tweetId} />
              </div>
            );
          }
          return (
            <div className="bg-gray-50 rounded-lg p-4 text-center w-full h-40 flex flex-col items-center justify-center">
              <TwitterIcon />
              <p className="text-sm text-gray-600 font-medium mt-2">
                Twitter Post
              </p>
            </div>
          );
        })()}

        {type === "web" && (
          <div className="bg-gray-50 rounded-lg p-3 text-center w-full h-40 flex flex-col items-center justify-center">
            <p className="text-sm text-gray-600 font-medium">Web Content</p>
            <p className="text-xs text-gray-500">Click to visit link</p>
          </div>
        )}
      </div>
    </div>
  );
}
