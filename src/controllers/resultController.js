const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

class ResultController {
  // সাবলেভেল থেকে বড় লেভেল বের করবে (A1 -> A)
  static getMainLevel(subLevel) {
    if (!subLevel) return null;
    return subLevel[0];
  }

  // বড় লেভার অনুযায়ী সাবলেভেলগুলো define করো
  static levelSublevelsMap = {
    A: ["A1", "A2"],
    B: ["B1", "B2"],
    C: ["C1", "C2"],
  };

  // বড় লেভেল (A, B, C) অনুযায়ী সার্টিফিকেট জেনারেট/আপডেট
  static async generateCertificates(userId) {
    try {
      const passedTests = await prisma.testResult.findMany({
        where: { userId, score: { gte: 25 } },
      });

      if (passedTests.length === 0) {
        console.log("No passed tests. Certificates not generated.");
        return;
      }

      const passedSublevels = {};
      for (const test of passedTests) {
        if (!test.certifiedLevel) continue;
        const mainLevel = this.getMainLevel(test.certifiedLevel);
        if (!mainLevel) continue;

        if (!passedSublevels[mainLevel]) passedSublevels[mainLevel] = new Set();
        passedSublevels[mainLevel].add(test.certifiedLevel);
      }

      for (const [level, requiredSublevels] of Object.entries(
        this.levelSublevelsMap
      )) {
        const passedSet = passedSublevels[level] || new Set();

        const allPassed = requiredSublevels.every((sub) => passedSet.has(sub));
        if (!allPassed) {
          console.log(`User has NOT passed all sublevels for level ${level}`);
          continue;
        }

        const sublevelsData = requiredSublevels
          .map((sub) => {
            const test = passedTests.find(
              (t) =>
                t.certifiedLevel === sub &&
                this.getMainLevel(t.certifiedLevel) === level
            );
            return test
              ? { competency: test.competency, level: test.certifiedLevel }
              : null;
          })
          .filter(Boolean);

        const existingCert = await prisma.certificate.findFirst({
          where: { userId, level },
        });

        if (!existingCert) {
          await prisma.certificate.create({
            data: {
              userId,
              level,
              competency: null,
              certificateData: JSON.stringify(sublevelsData),
              issuedAt: new Date(),
              certificateUrl: null,
            },
          });
          console.log(`Certificate for level ${level} created.`);
        } else {
          await prisma.certificate.update({
            where: { id: existingCert.id },
            data: {
              certificateData: JSON.stringify(sublevelsData),
              issuedAt: new Date(),
            },
          });
          console.log(`Certificate for level ${level} updated.`);
        }
      }
    } catch (error) {
      console.error("Generate certificates error:", error);
    }
  }

  // টেস্ট রেজাল্ট সাবমিট
  static async submitResult(req, res) {
    try {
      const { level, competency, answers } = req.body;
      const userId = req.user.id;

      if (!level || !competency || !Array.isArray(answers)) {
        return res.status(400).json({
          success: false,
          message: "Level, competency, and answers array are required",
        });
      }

      const getStepFromLevel = (level) => {
        if (level.startsWith("A")) return 1;
        if (level.startsWith("B")) return 2;
        if (level.startsWith("C")) return 3;
        return null;
      };

      const step = getStepFromLevel(level);
      if (!step) {
        return res.status(400).json({
          success: false,
          message: "Invalid level value",
        });
      }

      const questions = await prisma.question.findMany({
        where: { competency, level },
      });

      if (questions.length === 0) {
        return res.status(404).json({
          success: false,
          message: "No questions found for this competency and level",
        });
      }

      if (answers.length !== questions.length) {
        return res.status(400).json({
          success: false,
          message: `Expected ${questions.length} answers, got ${answers.length}`,
        });
      }

      let correctAnswers = 0;
      for (const ans of answers) {
        const question = questions.find(
          (q) => q.id.toString() === ans.questionId.toString()
        );
        if (!question) {
          return res.status(400).json({
            success: false,
            message: `Invalid questionId in answers`,
          });
        }
        if (ans.selectedOption === question.correctOption) {
          correctAnswers++;
        }
      }

      const score = Math.floor((correctAnswers / questions.length) * 100);
      const certifiedLevel = score >= 25 ? level : null;

      const result = await prisma.testResult.create({
        data: {
          userId,
          step,
          competency,
          score,
          totalQuestions: questions.length,
          correctAnswers,
          certifiedLevel,
          takenAt: new Date(),
        },
      });

      if (certifiedLevel) {
        await ResultController.generateCertificates(userId);
      }

      return res.status(200).json({
        success: true,
        message: `Test result submitted successfully. Score: ${score}%`,
        data: { result },
      });
    } catch (error) {
      console.error("Submit result error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to submit test result",
      });
    }
  }

  // ইউজারের টেস্ট রেজাল্টস নিয়ে আসা
  static async getUserResults(req, res) {
    try {
      const userId = req.user.id;
      const { competency, step } = req.query;

      const where = { userId };
      if (competency) where.competency = competency;
      if (step) where.step = Number.parseInt(step);

      const latestResult = await prisma.testResult.findFirst({
        where,
        orderBy: { takenAt: "desc" },
        select: {
          id: true,
          step: true,
          competency: true,
          score: true,
          correctAnswers: true,
          totalQuestions: true,
          certifiedLevel: true,
          takenAt: true,
        },
      });

      res.status(200).json({ success: true, data: { result: latestResult } });
    } catch (error) {
      console.error("Get user results error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to get test results",
      });
    }
  }
}

module.exports = ResultController;
