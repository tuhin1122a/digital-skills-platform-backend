// Test script to verify environment variables are set correctly
require("dotenv").config()

const requiredEnvVars = ["DATABASE_URL", "JWT_SECRET", "SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS"]

console.log("🔍 Checking Environment Variables...\n")

// Check required variables
const missingRequired = []
requiredEnvVars.forEach((varName) => {
  const value = process.env[varName]
  if (!value) {
    missingRequired.push(varName)
    console.log(`❌ ${varName}: Missing (Required)`)
  } else {
    // Mask sensitive values
    const maskedValue = ["JWT_SECRET", "SMTP_PASS", "DATABASE_URL"].includes(varName)
      ? "*".repeat(Math.min(value.length, 20))
      : value
    console.log(`✅ ${varName}: ${maskedValue}`)
  }
})

// JWT Secret length check
const jwtSecret = process.env.JWT_SECRET
if (jwtSecret && jwtSecret.length < 32) {
  console.log("❌ JWT_SECRET: Too short (minimum 32 characters)")
  missingRequired.push("JWT_SECRET (insufficient length)")
}

// Final result
console.log("\n📊 Summary:")
if (missingRequired.length === 0) {
  console.log("🎉 All required environment variables are set!")
  console.log("✨ You can now run: npm run dev")
} else {
  console.log("❌ Missing required variables:")
  missingRequired.forEach((varName) => {
    console.log(`   - ${varName}`)
  })
}
