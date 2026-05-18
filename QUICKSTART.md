# Real Estate Platform - Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Node.js v14+
- MongoDB (local or MongoDB Atlas)
- Git

### Installation Steps

1. **Install All Dependencies**
   \\\ash
   npm run install-all
   \\\

2. **Setup Environment Variables**

   Backend (.env):
   \\\
   MONGODB_URI=mongodb://localhost:27017/real-estate
   JWT_SECRET=your-secret-key
   PORT=5000
   \\\

   Frontend (.env):
   \\\
   VITE_API_BASE_URL=http://localhost:5000
   \\\

3. **Start Development Servers**
   \\\ash
   npm run dev
   \\\

   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## 📝 Key Commands

| Command | Purpose |
|---------|---------|
| \
pm run dev\ | Start both frontend & backend |
| \
pm run frontend\ | Start only React app |
| \
pm run backend\ | Start only Express server |
| \
pm run build\ | Build production frontend |
| \
pm run install-all\ | Install dependencies |

## 🏗️ Project Structure

\\\
backend/           → Express API server
├── models/        → MongoDB schemas
├── routes/        → API endpoints
├── middleware/    → Auth, validation
└── server.js      → Entry point

client/            → React frontend
├── src/
│   ├── pages/     → Page components
│   ├── components/→ Reusable components
│   ├── services/  → API calls
│   ├── stores/    → Zustand state
│   └── styles/    → Tailwind CSS
└── vite.config.js → Vite configuration
\\\

## 📚 Key Features

- ✅ Property search & filtering
- ✅ Image gallery & uploads
- ✅ Agent dashboard
- ✅ Map integration
- ✅ Save properties
- ✅ User authentication
- ✅ Admin controls

## 🔑 API Routes Summary

### Auth
- \POST /api/auth/register\
- \POST /api/auth/login\
- \GET /api/auth/me\

### Properties
- \GET /api/properties\ (with filters)
- \POST /api/properties\
- \PUT /api/properties/:id\
- \DELETE /api/properties/:id\

### Users
- \GET /api/users/saved\
- \POST /api/users/saved/:id\

### Agents
- \GET /api/agents\
- \POST /api/agents/register\

## 🎨 Styling

- **Tailwind CSS** for utility-first styling
- Custom config in \client/tailwind.config.js\
- Pre-built utility classes (\tn-primary\, \card\, \input\)

## 🔐 Authentication

- JWT token-based auth
- Stored in localStorage
- Zustand for state management
- Protected routes with middleware

## 🗺️ Map Integration

- Using Leaflet (free, open-source)
- Geospatial queries for nearby properties
- Interactive location display

## 📱 Responsive Design

- Mobile-first approach
- Grid layout adapts to screen size
- Touch-friendly components

## 🐛 Troubleshooting

**Port already in use**
\\\ash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9
\\\

**MongoDB connection fails**
- Check MONGODB_URI in .env
- Ensure MongoDB is running
- For Atlas: whitelist your IP

**Frontend can't connect to API**
- Verify backend is running on port 5000
- Check VITE_API_BASE_URL in .env
- Check browser console for CORS errors

## 📖 Next Steps

1. Add more property amenities options
2. Implement image upload to Cloudinary
3. Add property inquiries/messages
4. Build admin dashboard
5. Add email notifications
6. Implement property comparison
7. Add virtual tours

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

---

**Need help?** Check README.md or backend/README.md for detailed docs.
