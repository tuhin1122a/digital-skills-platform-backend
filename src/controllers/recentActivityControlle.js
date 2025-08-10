const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function getRecentActivityController(req, res) {
  try {
    const userId = req.params.userId || req.query.userId;
    if (!userId) {
      return res
        .status(400)
        .json({ success: false, message: "User ID is required" });
    }

    // 1. User এর TestResults থেকে সাম্প্রতিক ৫টি অ্যাসেসমেন্ট নিয়ে আসা
    const recentTests = await prisma.testResult.findMany({
      where: { userId },
      orderBy: { takenAt: "desc" },
      take: 5,
    });

    // 2. User এর Certificates থেকে সাম্প্রতিক ৫টি সার্টিফিকেট নিয়ে আসা
    const recentCertificates = await prisma.certificate.findMany({
      where: { userId },
      orderBy: { issuedAt: "desc" },
      take: 5,
    });

    // 3. দুইটা ডাটা একত্রে মাপা (date অনুযায়ী sort করে) + common format এ রূপান্তর
    const formattedTests = recentTests.map((test) => ({
      type: "assessment_completed",
      level: test.certifiedLevel || "N/A",
      score: test.score,
      date: test.takenAt,
      description: `${test.certifiedLevel || "Level"} Assessment Completed`,
      status: test.score >= 70 ? "Passed" : "Failed", // ধরলাম passing score 70%
    }));

    const formattedCertificates = recentCertificates.map((cert) => ({
      type: "certificate_issued",
      level: cert.level,
      date: cert.issuedAt,
      description: `Certificate Issued for Level ${cert.level}`,
      certificateUrl: cert.certificateUrl || null,
    }));

    // 4. দুইটা মিক্স করে তারিখ অনুসারে সাজানো
    const combined = [...formattedTests, ...formattedCertificates];
    combined.sort((a, b) => b.date - a.date);

    // 5. সর্বোচ্চ 10 টি recent activity return করা
    const recentActivities = combined.slice(0, 10);

    return res.status(200).json({
      success: true,
      data: recentActivities,
    });
  } catch (error) {
    console.error("Error fetching recent activity:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching recent activity",
    });
  }
}

module.exports = { getRecentActivityController };
