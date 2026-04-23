import Topic from "../models/Topic.js";
import Timeline from "../models/Timeline.js";

export const getAllTopics = async (req, res) => {
  try {
    const { genre, month, year } = req.query;
    
    let filter = { isActive: true };
    
    // Filter by genre if provided
    if (genre) {
      filter.genre = genre;
    }
    
    const allTopics = await Topic.find(filter);
    
    // If month and year are provided, get timelines and filter
    if (month && year) {
      const topicsWithTimelines = await Promise.all(allTopics.map(async (topic) => {
        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 0, 23, 59, 59);
        
        const timelines = await Timeline.find({
          topic_id: topic._id,
          date: {
            $gte: startDate.toISOString(),
            $lte: endDate.toISOString()
          }
        });
        
        return {
          ...topic.toObject(),
          timelineCount: timelines.length
        };
      }));
      
      return res.status(200).json(topicsWithTimelines);
    }

    res.status(200).json(allTopics);
  } catch (error) {
    console.log("Error in getAllTopics:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getTimelinesByTopicId = async (req, res) => { 
  try {
    const { id: selectedTopicId } = req.params;

    const timelines = await Timeline.find({
      topic_id: selectedTopicId
    });

  //   const timelines = await Timeline.find({ topic_id: selectedTopicId })
  // .sort({ date: 1 }); // ascending

    res.status(200).json(timelines);
  } catch (error) {
    console.log("Error in getTimelinesByTopicId controller:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};







