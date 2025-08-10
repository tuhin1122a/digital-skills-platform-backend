const express = require("express")
const { PrismaClient } = require("@prisma/client")
const { authenticateToken } = require("../middleware/auth")

const router = express.Router()
const prisma = new PrismaClient()

// All routes require authentication
router.use(authenticateToken)

// Get user's certificates
router.get("/my-certificates", async (req, res) => {
  try {
    const certificates = await prisma.certificate.findMany({
      where: { userId: req.user.id },
      orderBy: { issuedAt: "desc" },
    })

    res.status(200).json({
      success: true,
      data: { certificates },
    })
  } catch (error) {
    console.error("Get certificates error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to get certificates",
    })
  }
})

module.exports = router
