const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const validLevels = ["A1", "A2", "B1", "B2", "C1", "C2"];

class QuestionController {
  static async addQuestion(req, res) {
    try {
      const { competency, level, questionText, options, correctOption } =
        req.body;

      if (
        !competency ||
        !level ||
        !questionText ||
        !options ||
        correctOption === undefined
      ) {
        return res.status(400).json({
          success: false,
          message:
            "All fields are required: competency, level, questionText, options, correctOption",
        });
      }

      if (!validLevels.includes(level)) {
        return res.status(400).json({
          success: false,
          message: `Level must be one of ${validLevels.join(", ")}`,
        });
      }

      if (!Array.isArray(options) || options.length < 2) {
        return res.status(400).json({
          success: false,
          message: "Options must be an array with at least 2 items",
        });
      }

      if (correctOption < 0 || correctOption >= options.length) {
        return res.status(400).json({
          success: false,
          message: "Correct option index is invalid",
        });
      }

      const question = await prisma.question.create({
        data: {
          competency,
          level,
          questionText,
          options,
          correctOption,
        },
      });

      res.status(201).json({
        success: true,
        message: "Question added successfully",
        data: { question },
      });
    } catch (error) {
      console.error("Add question error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to add question",
      });
    }
  }

  static async getQuestions(req, res) {
    try {
      const { competency, level, limit = 10, page = 1 } = req.query;

      const where = {};
      if (competency) where.competency = competency;
      if (level && validLevels.includes(level)) where.level = level;

      const skip = (parseInt(page) - 1) * parseInt(limit);

      const [questions, total] = await Promise.all([
        prisma.question.findMany({
          where,
          select: {
            id: true,
            competency: true,
            level: true,
            questionText: true,
            options: true,
            createdAt: true,
          },
          skip,
          take: parseInt(limit),
          orderBy: { createdAt: "desc" },
        }),
        prisma.question.count({ where }),
      ]);

      res.status(200).json({
        success: true,
        data: {
          questions,
          pagination: {
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            totalPages: Math.ceil(total / parseInt(limit)),
          },
        },
      });
    } catch (error) {
      console.error("Get questions error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to get questions",
      });
    }
  }

  static async getCompetencies(req, res) {
    try {
      const competencies = await prisma.question.findMany({
        select: {
          competency: true,
        },
        distinct: ["competency"],
      });

      const competencyList = competencies.map((c) => c.competency);

      res.status(200).json({
        success: true,
        data: { competencies: competencyList },
      });
    } catch (error) {
      console.error("Get competencies error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to get competencies",
      });
    }
  }

  static async getQuestionsByUserId(req, res) {
    try {
      const userId = req.params.id || req.query.userId;
      if (!userId) {
        return res.status(400).json({
          success: false,
          message: "userId is required",
        });
      }

      const { page = 1, limit = 22 } = req.query;

      // certifiedLevel থেকে পরবর্তী প্রশ্নের level মেপিং
      const nextLevelMap = {
        A1: "A2",
        A2: "B1",
        B1: "B2",
        B2: "C1",
        C1: "C2",
        C2: "C2", // সর্বোচ্চ level
      };

      // ইউজারের সর্বশেষ সফল সার্টিফিকেশন লেভেল
      const lastResult = await prisma.testResult.findFirst({
        where: {
          userId,
          certifiedLevel: {
            not: null,
          },
        },
        orderBy: {
          takenAt: "desc",
        },
      });

      let questionsLevel;

      if (!lastResult) {
        // কোনো রেজাল্ট না থাকলে A1 level এর প্রশ্ন দিবে
        questionsLevel = "A1";
      } else {
        // রেজাল্ট থাকলে তার certifiedLevel এর পরবর্তী level
        const certifiedLevel = lastResult.certifiedLevel;
        questionsLevel = nextLevelMap[certifiedLevel];

        // Safety fallback: যদি certifiedLevel invalid হয় তাহলে A1 ধরে নাও
        if (!questionsLevel) questionsLevel = "A1";
      }

      const skip = (parseInt(page) - 1) * parseInt(limit);

      const [questions, total] = await Promise.all([
        prisma.question.findMany({
          where: {
            level: questionsLevel,
          },
          select: {
            id: true,
            competency: true,
            level: true,
            questionText: true,
            options: true,
            createdAt: true,
          },
          skip,
          take: parseInt(limit),
          orderBy: { createdAt: "desc" },
        }),
        prisma.question.count({
          where: {
            level: questionsLevel,
          },
        }),
      ]);

      res.status(200).json({
        success: true,
        data: {
          level: questionsLevel,
          questions,
          pagination: {
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            totalPages: Math.ceil(total / parseInt(limit)),
          },
        },
      });
    } catch (error) {
      console.error("Get questions by userId error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to get questions by userId",
      });
    }
  }
}

module.exports = QuestionController;
