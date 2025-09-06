import React, { useEffect, useState } from "react"
import { Button } from "../components/Button"
import { Card } from "../components/Card"
import { CreateContentModal } from "../components/CreateContentModal"
import { SearchBar } from "../components/SearchBar"
import { PlusIcon } from "../icons/PlusIcon"
import { ShareIcon } from "../icons/ShareIcon"
import { Sidebar } from "../components/Sidebar"
import { useContent } from "../hooks/useContent"
import { useAuth } from "../contexts/AuthContext"
import { BACKEND_URL } from "../config";
import axios from "axios"

export function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const {contents, refresh, deleteContent} = useContent();
  const { logout } = useAuth();

  useEffect(() => {
    refresh();
  }, [modalOpen])

  // Filter and search content
  const filteredContents = contents.filter(content => {
    const title = content?.title ?? ""; // fallback to empty string
    const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase());
  
    const matchesFilter =
      filterType === "all" || content?.type === filterType;
  
    return matchesSearch && matchesFilter;
  });

  // Handle content deletion
  const handleDeleteContent = async (contentId: string) => {
    console.log("Attempting to delete content with ID:", contentId);
    if (window.confirm("Are you sure you want to delete this content?")) {
      try {
        await deleteContent(contentId);
        alert("Content deleted successfully!");
      } catch (error) {
        console.error("Delete error:", error);
        alert("Failed to delete content. Please try again.");
      }
    }
  };

  return <div className="min-h-screen bg-gray-50">
    <Sidebar />
    <div className="ml-72 min-h-screen">
      <CreateContentModal open={modalOpen} onClose={() => {
        setModalOpen(false);
      }} />
      
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">My Learning Brain</h1>
            <p className="text-gray-600">Organize and share your favorite content</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => {
              setModalOpen(true)
            }} variant="primary" text="Add Content" startIcon={<PlusIcon />}></Button>
            <Button onClick={async () => {
                const response = await axios.post(`${BACKEND_URL}/api/v1/brain/share`, {
                    share: true
                }, {
                    headers: {
                        "Authorization": localStorage.getItem("token")
                    }
                });
                const shareUrl = `http://localhost:5173/share/${response.data.hash}`;
                alert(`Share your brain: ${shareUrl}`);
            }} variant="secondary" text="Share Brain" startIcon={<ShareIcon />}></Button>
            <Button onClick={logout} variant="secondary" text="Logout" startIcon={<></>}></Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <SearchBar 
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onFilterChange={setFilterType}
          currentFilter={filterType}
        />

        {/* Content Grid */}
        {filteredContents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredContents.map((content, index) => {
              console.log("Content object:", content);
              const {type, link, title, _id} = content;
              return (
                <Card 
                  key={index}
                  type={type}
                  link={link}
                  title={title}
                  onDelete={() => handleDeleteContent(_id)}
                />
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <PlusIcon />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm || filterType !== "all" ? "No content found" : "No content yet"}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || filterType !== "all" 
                ? "Try adjusting your search or filter criteria" 
                : "Start building your learning brain by adding your first piece of content"
              }
            </p>
            {!searchTerm && filterType === "all" && (
              <Button 
                onClick={() => setModalOpen(true)} 
                variant="primary" 
                text="Add Your First Content" 
                startIcon={<PlusIcon />}
              />
            )}
          </div>
        )}
      </div>
    </div>
  </div>
}

