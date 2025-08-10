const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { PrismaClient } = require("@prisma/client");
const { generateOTP, sendOTPEmail } = require("../utils/otp");
const { sendResetPasswordEmail } = require("../utils/email");
const { validateEmail, validatePassword } = require("../utils/validation");

const prisma = new PrismaClient();

class AuthController {
  // Register new user
  static async register(req, res) {
    try {
      const { name, email, password, phone, role = "STUDENT" } = req.body;

      // Validation (assumed done before)

      // Check if user exists
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "User with this email already exists",
        });
      }

      // Hash password
      const saltRounds = 12;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      // Generate OTP for email verification
      const otpCode = generateOTP();
      const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min

      // Create user (unverified)
      const user = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          phone,
          role,
          isVerified: false,
          otpCode,
          otpExpiry,
        },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          isVerified: true,
          createdAt: true,
        },
      });

      // Send OTP email
      await sendOTPEmail(email, otpCode, name);

      res.status(201).json({
        success: true,
        message: "User registered. Please verify your email with the OTP sent.",
        data: { user },
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ success: false, message: "Registration failed" });
    }
  }

  // Verify OTP
  static async verifyOTP(req, res) {
    try {
      const { email, otpCode } = req.body;

      if (!email || !otpCode) {
        return res
          .status(400)
          .json({ success: false, message: "Email and OTP code are required" });
      }

      const user = await prisma.user.findUnique({ where: { email } });

      if (!user) {
        return res
          .status(404)
          .json({ success: false, message: "User not found" });
      }

      if (user.isVerified) {
        return res
          .status(400)
          .json({ success: false, message: "User already verified" });
      }

      if (!user.otpCode || user.otpCode !== otpCode) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid OTP code" });
      }

      if (new Date() > user.otpExpiry) {
        return res
          .status(400)
          .json({ success: false, message: "OTP code has expired" });
      }

      // Mark user as verified
      await prisma.user.update({
        where: { id: user.id },
        data: { isVerified: true, otpCode: null, otpExpiry: null },
      });

      res
        .status(200)
        .json({ success: true, message: "Email verified successfully" });
    } catch (error) {
      console.error("OTP verification error:", error);
      res
        .status(500)
        .json({ success: false, message: "OTP verification failed" });
    }
  }

  // Login user
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res
          .status(400)
          .json({ success: false, message: "Email and password are required" });
      }

      const user = await prisma.user.findUnique({ where: { email } });

      if (!user) {
        return res
          .status(401)
          .json({ success: false, message: "Invalid credentials" });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res
          .status(401)
          .json({ success: false, message: "Invalid credentials" });
      }

      if (!user.isVerified) {
        return res
          .status(401)
          .json({ success: false, message: "Please verify your email first" });
      }

      // Generate JWT token
      const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "24h" }
      );

      res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
          token,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
        },
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ success: false, message: "Login failed" });
    }
  }

  // Get user profile
  static async getProfile(req, res) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.user.id },
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          role: true,
          isVerified: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      res.status(200).json({ success: true, data: { user } });
    } catch (error) {
      console.error("Get profile error:", error);
      res
        .status(500)
        .json({ success: false, message: "Failed to get profile" });
    }
  }

  // Update user profile
  static async updateProfile(req, res) {
    try {
      const { name, phone } = req.body;
      const updateData = {};
      if (name) updateData.name = name;
      if (phone) updateData.phone = phone;

      if (Object.keys(updateData).length === 0) {
        return res
          .status(400)
          .json({ success: false, message: "No valid fields to update" });
      }

      const updatedUser = await prisma.user.update({
        where: { id: req.user.id },
        data: updateData,
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          role: true,
          updatedAt: true,
        },
      });

      res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: { user: updatedUser },
      });
    } catch (error) {
      console.error("Update profile error:", error);
      res
        .status(500)
        .json({ success: false, message: "Failed to update profile" });
    }
  }

  // Resend OTP
  static async resendOTP(req, res) {
    try {
      const { email } = req.body;

      if (!email) {
        return res
          .status(400)
          .json({ success: false, message: "Email is required" });
      }

      const user = await prisma.user.findUnique({ where: { email } });

      if (!user) {
        return res
          .status(404)
          .json({ success: false, message: "User not found" });
      }

      if (user.isVerified) {
        return res
          .status(400)
          .json({ success: false, message: "User already verified" });
      }

      // Generate new OTP & expiry
      const otpCode = generateOTP();
      const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

      await prisma.user.update({
        where: { id: user.id },
        data: { otpCode, otpExpiry },
      });

      await sendOTPEmail(email, otpCode, user.name);

      res.status(200).json({ success: true, message: "OTP sent successfully" });
    } catch (error) {
      console.error("Resend OTP error:", error);
      res.status(500).json({ success: false, message: "Failed to resend OTP" });
    }
  }

  // Forgot Password: send reset link
  static async forgotPassword(req, res) {
    try {
      const { email } = req.body;
      if (!email) {
        return res
          .status(400)
          .json({ success: false, message: "Email is required" });
      }

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        // Don't reveal if email exists or not
        return res.status(200).json({
          success: true,
          message: "If this email is registered, a reset link has been sent",
        });
      }

      // Generate token and expiry
      const resetToken = crypto.randomBytes(32).toString("hex");
      const resetExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

      // Save to user
      await prisma.user.update({
        where: { id: user.id },
        data: {
          resetPasswordToken: resetToken,
          resetPasswordExpiry: resetExpiry,
        },
      });

      // Create reset URL
      const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

      // Send email
      await sendResetPasswordEmail(user.email, user.name, resetUrl);

      res.status(200).json({
        success: true,
        message: "If this email is registered, a reset link has been sent",
      });
    } catch (error) {
      console.error("Forgot password error:", error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  }

  // Verify Reset Token
  static async verifyResetToken(req, res) {
    try {
      const { token } = req.body;
      console.log("Received token:", token); // এটা যোগ করো
      if (!token) {
        return res
          .status(400)
          .json({ valid: false, error: "Token is required" });
      }

      const user = await prisma.user.findFirst({
        where: {
          resetPasswordToken: token,
          resetPasswordExpiry: { gt: new Date() },
        },
      });

      if (!user) {
        return res
          .status(400)
          .json({ valid: false, error: "Invalid or expired reset token" });
      }

      res.status(200).json({ valid: true });
    } catch (error) {
      console.error("Verify reset token error:", error);
      res.status(500).json({ valid: false, error: "Server error" });
    }
  }
  // Reset Password: verify token and update password
  static async resetPassword(req, res) {
    try {
      const { token, newPassword } = req.body;
      console.log("Received token for reset:", token); // এটা যোগ করো
      console.log("Received new password for reset:", newPassword); // এটা যোগ করো

      if (!token || !newPassword) {
        return res.status(400).json({
          success: false,
          message: "Token and new password are required",
        });
      }

      const user = await prisma.user.findFirst({
        where: {
          resetPasswordToken: token,
          resetPasswordExpiry: { gt: new Date() },
        },
      });

      if (!user) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid or expired reset token" });
      }

      // Hash new password
      const saltRounds = 12;
      const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

      // Update password and clear reset token
      await prisma.user.update({
        where: { id: user.id },
        data: {
          password: hashedPassword,
          resetPasswordToken: null,
          resetPasswordExpiry: null,
        },
      });

      res
        .status(200)
        .json({ success: true, message: "Password reset successfully" });
    } catch (error) {
      console.error("Reset password error:", error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  }
}

module.exports = AuthController;
