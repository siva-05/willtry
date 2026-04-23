import { useState, useEffect } from "react";
import { useContentStore } from "../store/useContentStore";
import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
import ProfileHeader from "../components/ProfileHeader";
import TopicList from "../components/TopicList";
import FilterPanel from "../components/FilterPanel";
import ContentContainer from "../components/ContentContainer";
import NoContentPlaceholder from "../components/NoContentPlaceholder";
import { ChevronLeft, ChevronRight, Menu } from "lucide-react";

function ChatPage() {
  const { selectedTopic, setSelectedTopic } = useContentStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleBackToList = () => {
    setSelectedTopic(null);
  };

  // Auto-close sidebar on mobile when topic is selected
  useEffect(() => {
    if (selectedTopic && window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  }, [selectedTopic]);

  return (
    <div className="relative w-full h-screen flex flex-col md:flex-row overflow-hidden bg-slate-900">
      
      {/* MOBILE HEADER - Only visible on small screens */}
      {selectedTopic && (
        <div className="md:hidden bg-slate-800/80 backdrop-blur-sm border-b border-slate-700/50 px-4 py-3 flex items-center gap-3 flex-shrink-0 z-50">
          <button
            onClick={handleBackToList}
            className="p-2 hover:bg-slate-700/50 rounded-lg transition"
            aria-label="Back"
          >
            <ChevronLeft className="w-6 h-6 text-cyan-400" />
          </button>
          <h2 className="text-slate-100 font-bold flex-1 truncate">{selectedTopic.topicName}</h2>
        </div>
      )}

      {/* LEFT SIDEBAR - Responsive */}
      <div
        className={`
          fixed md:relative
          transition-all duration-300 ease-in-out
          bg-slate-800/50 backdrop-blur-sm flex flex-col
          h-full w-full md:w-80
          border-r border-slate-700/50
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          md:translate-x-0
          z-40 md:z-auto
          top-0 left-0 md:inset-auto
          ${selectedTopic ? "hidden md:flex" : ""}
          overflow-hidden
        `}
      >
        <ProfileHeader onClose={() => setIsSidebarOpen(false)} />
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <FilterPanel />
          <TopicList />
        </div>
      </div>

      {/* Sidebar backdrop for mobile */}
      {isSidebarOpen && !selectedTopic && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 md:hidden bg-black/50 z-30"
          aria-label="Close sidebar"
        />
      )}

      {/* MOBILE MENU BUTTON - Only visible on small screens when sidebar closed */}
      {!isSidebarOpen && !selectedTopic && (
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="md:hidden fixed left-4 top-4 z-50 p-2 hover:bg-slate-700/50 rounded-lg transition bg-slate-900/80"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5 text-cyan-400" />
        </button>
      )}

      {/* RIGHT SIDE - Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <BorderAnimatedContainer>
          {selectedTopic ? <ContentContainer /> : <NoContentPlaceholder />}
        </BorderAnimatedContainer>
      </div>
    </div>
  );
}

export default ChatPage;
