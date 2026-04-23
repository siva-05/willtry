import mongoose from "mongoose";
import Topic from "../src/models/Topic.js";
import { ENV } from "../src/lib/env.js";

const seedTopics = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(ENV.MONGO_URI);
    console.log("✓ Connected to MongoDB");

    // Sample topics data
    const sampleTopics = [
      {
        topicName: "Climate Change Policy",
        genre: "Environment",
        governmentAuthority: "Ministry of Environment & Forest",
      },
      {
        topicName: "Healthcare Reform",
        genre: "Health",
        governmentAuthority: "Department of Health & Human Services",
      },
      {
        topicName: "Infrastructure Development",
        genre: "Infrastructure",
        governmentAuthority: "Ministry of Road Transport & Highways",
      },
      {
        topicName: "Digital India Initiative",
        genre: "Technology",
        governmentAuthority: "Ministry of Electronics & Information Technology",
      },
      {
        topicName: "Education Policy 2025",
        genre: "Education",
        governmentAuthority: "Ministry of Education",
      },
      {
        topicName: "Labor Rights & Welfare",
        genre: "Labor",
        governmentAuthority: "Ministry of Labor & Employment",
      },
      {
        topicName: "Agricultural Development",
        genre: "Agriculture",
        governmentAuthority: "Ministry of Agriculture & Farmers Welfare",
      },
      {
        topicName: "Defense & Security",
        genre: "Defense",
        governmentAuthority: "Ministry of Defence",
      },
    ];

    // Clear existing topics (optional - comment out if you want to keep existing ones)
    await Topic.deleteMany({});
    console.log("✓ Cleared existing topics");

    // Insert sample topics
    const inserted = await Topic.insertMany(sampleTopics);
    console.log(`✓ Successfully seeded ${inserted.length} topics`);

    // Display inserted topics
    console.log("\nSeeded Topics:");
    inserted.forEach((topic) => {
      console.log(`  • ${topic.topicName} (${topic.governmentAuthority})`);
    });

    await mongoose.disconnect();
    console.log("\n✓ Database connection closed");
  } catch (error) {
    console.error("✗ Error seeding topics:", error.message);
    process.exit(1);
  }
};

seedTopics();
