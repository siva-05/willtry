import { useEffect } from "react";
import { useContentStore } from "../store/useContentStore";
import TopicsLoadingSkeleton from "./TopicsLoadingSkeleton";
import { useAuthStore } from "../store/useAuthStore";

function TopicList() {
  const { allTopics, getAllTopics, setSelectedTopic, isTopicsLoading } = useContentStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    getAllTopics();
  }, [getAllTopics]);

  if (isTopicsLoading) return <TopicsLoadingSkeleton />;

  return (
    <>
      {allTopics.map((topic) => (
        <div
          key={topic._id}
          className="bg-cyan-500/10 p-3 md:p-4 rounded-lg cursor-pointer hover:bg-cyan-500/20 transition-colors active:scale-95 md:active:scale-100"
          onClick={() => setSelectedTopic(topic)}
        >
          <div className="flex items-center gap-2 md:gap-3 min-w-0">
            <div className={`avatar ${onlineUsers.includes(topic._id) ? "online" : "offline"} flex-shrink-0`}>
              <div className="size-10 md:size-12 rounded-full">
                <img src={topic.profilePic || "/avatar.png"} alt={topic.topicName} />
              </div>
            </div>
            <h4 className="text-slate-200 font-medium text-xs md:text-sm truncate">{topic.topicName}</h4>
          </div>
        </div>
      ))}
    </>
  );
}
export default TopicList;
