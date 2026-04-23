import { useEffect, useRef } from "react";
import { useContentStore } from "../store/useContentStore";
import ContentHeader from "./ContentHeader";
import NoTimelinePlaceholder from "./NoTimelinePlaceholder";
import ContentFooter from "./ContentFooter";
import TimelinesLoadingSkeleton from "./TimelinesLoadingSkeleton";

function ChatContainer() {
  const {
    selectedTopic,
    getTimelinesByTopicId,
    timelines,
    isTimelinesLoading,
  } = useContentStore();
  const timelineEndRef = useRef(null);

  useEffect(() => {
    getTimelinesByTopicId(selectedTopic._id);
  }, [selectedTopic, getTimelinesByTopicId]);

  useEffect(() => {
    if (timelineEndRef.current) {
      timelineEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [timelines]);

  return (
    <div className="flex flex-col w-full h-full overflow-hidden">
      <ContentHeader />
      <div className="flex-1 px-3 md:px-6 overflow-y-auto py-4 md:py-8 w-full">

        {timelines.length > 0 && !isTimelinesLoading ? (<div className="tabs tabs-boxed bg-transparent p-1 md:p-2 m-1 md:m-2">
          <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
            {timelines.map((timeline, index) => (

              <li key={timeline._id} >
                {index !== 0 && <hr />}

                <div className="timeline-middle">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-5 w-5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                <div
                  className={
                    index % 2 === 0
                      ? "timeline-start mb-6 md:mb-10 md:text-end text-sm md:text-base"
                      : "timeline-end md:mb-10 mb-6 text-sm md:text-base"
                  }
                >
                  <time className="font-mono italic text-xs md:text-sm">{timeline.date}</time>
                  <div className="text-base md:text-lg font-black">{timeline.title}</div>
                  <p className="text-xs md:text-sm text-slate-300">{timeline.description}</p>
                </div>

                <hr />
              </li>
            ))}
          </ul>
          {/* 👇 scroll target */}
          <div ref={timelineEndRef} />
        </div>
        ) : isTimelinesLoading ? (
          <TimelinesLoadingSkeleton />
        ) : (
          <NoTimelinePlaceholder name={selectedTopic.topicName} />
        )}
      </div>
      {!isTimelinesLoading && timelines.length > 0 && <ContentFooter />}

    </div>
  );
}

export default ChatContainer;
