# Digital Competency Assessment Platform - Backend

A comprehensive REST API for a multi-stage digital competency assessment platform built with Express.js, Prisma, and MongoDB.

## 📁 Project Structure

\`\`\`
backend/
├── src/
│   ├── controllers/          # Request handlers
│   │   ├── authController.js
│   │   ├── questionController.js
│   │   └── resultController.js
│   ├── middleware/           # Custom middleware
│   │   └── auth.js
│   ├── routes/              # API routes
│   │   ├── auth.js
│   │   ├── questions.js
│   │   ├── results.js
│   │   └── certificates.js
│   └── utils/               # Utility functions
│       ├── otp.js
│       └── validation.js
├── scripts/                 # Database scripts
│   ├── test-env.js
│   └── seed-mongodb.js
├── prisma/                  # Prisma schema
│   └── schema.prisma
├── server.js               # Main application file
├── package.json
├── .env.example
├── .gitignore
└── README.md
\`\`\`

## 🚀 Quick Start

1. **Install dependencies:**
   \`\`\`bash
   cd backend
   npm install
   \`\`\`

2. **Setup environment:**
   \`\`\`bash
   cp .env.example .env
   # Edit .env with your configuration
   \`\`\`

3. **Setup database:**
   \`\`\`bash
   npm run db:generate
   npm run db:push
   \`\`\`

4. **Test configuration:**
   \`\`\`bash
   npm run test:env
   \`\`\`

5. **Seed sample data (optional):**
   \`\`\`bash
   npm run seed
   \`\`\`

6. **Start server:**
   \`\`\`bash
   npm run dev
   \`\`\`

## 📡 API Endpoints

### Authentication
- \`POST /api/auth/register\` - Register new user
- \`POST /api/auth/login\` - User login  
- \`POST /api/auth/verify-otp\` - Verify email OTP
- \`GET /api/auth/profile\` - Get user profile

### Questions
- \`GET /api/questions\` - Get questions (filtered)
- \`POST /api/questions\` - Add question (Admin only)
- \`GET /api/questions/competencies\` - Get available competencies

### Results  
- \`POST /api/results/submit\` - Submit test result
- \`GET /api/results/my-results\` - Get user's results

### Certificates
- \`GET /api/certificates/my-certificates\` - Get user's certificates

### System
- \`GET /health\` - Health check
- \`GET /api\` - API information

## 🔧 Environment Variables

Create a \`.env\` file with these required variables:

\`\`\`env
# Database
DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/competency_assessment"

# JWT
JWT_SECRET="your-super-secret-jwt-key-minimum-32-characters-long"
JWT_EXPIRES_IN="24h"

# Email
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-gmail-app-password"

# App
APP_NAME="Digital Competency Assessment"
PORT=5000
FRONTEND_URL="http://localhost:3000"
\`\`\`

## 🛡️ Security Features

- JWT authentication with token expiration
- bcrypt password hashing (12 salt rounds)
- Rate limiting (100 requests per 15 minutes)
- Input validation and sanitization
- Role-based access control (Student/Admin/Supervisor)
- CORS protection
- Security headers with Helmet

## 📊 Database Models

### User
- Personal information and authentication
- Role-based access (STUDENT, ADMIN, SUPERVISOR)
- Email verification with OTP

### Question
- Competency-based categorization
- Multi-level difficulty (1, 2, 3)
- Multiple choice format

### TestResult
- User progress tracking
- Score calculation and certification
- Step-by-step assessment

### Certificate
- Achievement recognition
- Competency and level certification

## 🧪 Testing

Test your environment setup:
\`\`\`bash
npm run test:env
\`\`\`

Test API endpoints with curl:
\`\`\`bash
# Health check
curl http://localhost:5000/health

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"SecurePass123!"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"SecurePass123!"}'
\`\`\`

## 📝 Scripts

- \`npm run dev\` - Start development server with nodemon
- \`npm start\` - Start production server
- \`npm run db:generate\` - Generate Prisma client
- \`npm run db:push\` - Push schema to database
- \`npm run db:studio\` - Open Prisma Studio
- \`npm run test:env\` - Test environment configuration
- \`npm run seed\` - Seed sample questions
- \`npm run setup\` - Complete setup (install + generate + test)

## 🚀 Deployment

The backend is ready for deployment to platforms like:
- Heroku
- Railway
- Render
- DigitalOcean App Platform
- AWS/GCP/Azure

Make sure to set environment variables in your deployment platform.

## 📄 License

MIT License
\`\`\`

This backend provides a complete, production-ready API for your digital competency assessment platform!
