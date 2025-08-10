// Import Prisma Client (এখানে ধরে নিচ্ছি এক্সটার্নাল ফাইল থেকে আসে)
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function getUserProgressController(req, res) {
  try {
    const userId = req.params.userId || req.query.userId;
    if (!userId) {
      return res
        .status(400)
        .json({ success: false, message: "User ID is required" });
    }

    // 1. User এর টেস্ট রেজাল্ট ডাটাবেস থেকে নিয়ে আসা (step অনুসারে sort করে)
    const results = await prisma.testResult.findMany({
      where: { userId },
      orderBy: { step: "asc" },
    });

    // 2. লেভেলগুলো ডিফাইন করা
    const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];

    // 3. ডিফল্ট progressData তৈরি, সব লেভেল লক করা অবস্থায়
    const progressData = levels.map((level) => ({
      level,
      status: "locked",
      score: null,
      unlocked: false,
    }));

    // 4. ইউজারের টেস্ট রেজাল্ট অনুযায়ী প্রগ্রেস আপডেট করা
    for (const result of results) {
      // result.certifiedLevel হলো enum value, string আকারে ধরে নিচ্ছি
      const levelIndex = levels.indexOf(result.certifiedLevel);
      if (levelIndex !== -1) {
        progressData[levelIndex].score = result.score;
        progressData[levelIndex].status = "completed";
        progressData[levelIndex].unlocked = true;

        // পরের লেভেল আনলক করা
        if (progressData[levelIndex + 1]) {
          progressData[levelIndex + 1].status = "available";
          progressData[levelIndex + 1].unlocked = true;
        }
      }
    }

    // 5. যদি ইউজারের কোন টেস্ট রেজাল্ট না থাকে, তাহলে প্রথম লেভেল আনলক করা
    if (results.length === 0) {
      progressData[0].status = "available";
      progressData[0].unlocked = true;
    }

    // 6. রেসপন্স দেওয়া
    return res.status(200).json({
      success: true,
      data: progressData,
    });
  } catch (error) {
    console.error("Error fetching user progress:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching user progress",
    });
  }
}

module.exports = { getUserProgressController };
