import { XIcon, Shield } from "lucide-react";
import { useContentStore } from "../store/useContentStore";
import { useEffect } from "react";

function ContentHeader() {
  const { selectedTopic, setSelectedTopic } = useContentStore();

  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === "Escape") setSelectedTopic(null);
    };

    window.addEventListener("keydown", handleEscKey);

    // cleanup function
    return () => window.removeEventListener("keydown", handleEscKey);
  }, [setSelectedTopic]);

  return (
    <div
      className="flex justify-between items-center bg-gradient-to-r from-slate-800/50 to-slate-700/30 border-b
   border-slate-700/50 px-3 md:px-6 py-4 md:py-5 flex-1 gap-4"
    >
      {/* Left Section - Topic Name */}
      <div className="flex items-center space-x-3 min-w-0 flex-1">
        <div className="truncate">
          <h3 className="text-slate-200 font-bold text-lg md:text-xl truncate">{selectedTopic.topicName}</h3>
        </div>
      </div>

      {/* Right Section - Government Authority */}
      {selectedTopic.governmentAuthority && (
        <div className="hidden sm:flex items-center space-x-2 px-3 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex-shrink-0">
          <Shield className="w-4 h-4 md:w-5 md:h-5 text-cyan-400 flex-shrink-0" />
          <span className="text-xs md:text-sm text-cyan-300 font-medium truncate whitespace-nowrap">
            {selectedTopic.governmentAuthority}
          </span>
        </div>
      )}

      {/* Close Button */}
      <button onClick={() => setSelectedTopic(null)} className="p-1 flex-shrink-0">
        <XIcon className="w-5 h-5 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer" />
      </button>
    </div>
  );
}
export default ContentHeader;
