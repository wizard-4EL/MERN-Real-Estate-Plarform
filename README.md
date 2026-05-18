# Real Estate Platform - MERN Stack

A comprehensive full-stack real estate platform built with MERN (MongoDB, Express, React, Node.js) that enables property listing, advanced filtering, agent management, and property bookmarking.

## Features

### Property Management
- ✅ Property listings with detailed information
- ✅ Advanced filtering (type, price, bedrooms, bathrooms, location)
- ✅ Full-text search across properties
- ✅ Property status tracking (active, sold, pending, off-market)
- ✅ Featured properties highlight
- ✅ View count tracking per property
- ✅ Property ratings and reviews

### Image Management
- ✅ Multiple image upload support
- ✅ Image gallery with thumbnail navigation
- ✅ Integration ready for Cloudinary
- ✅ Responsive image display

### User Features
- ✅ User authentication (login/register)
- ✅ Role-based access (buyer, agent, admin)
- ✅ Save properties for later
- ✅ User profile management
- ✅ Saved properties list with pagination

### Agent Dashboard
- ✅ Agent registration and verification
- ✅ Agent profile with specializations
- ✅ Dashboard with stats (listings, sales, views, rating)
- ✅ Property management (create, update, delete)
- ✅ Agent performance metrics
- ✅ Agent discovery for buyers

### Map Integration
- ✅ Interactive map using Leaflet
- ✅ Property location display
- ✅ Geospatial queries (nearby properties)
- ✅ Distance-based search

### Design Inspiration
- Inspired by Airbnb and Zillow
- Modern, clean UI with Tailwind CSS
- Responsive design for all devices
- Professional color scheme and typography

## Project Structure

`
MERN-Real Estate Platform/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Property.js
│   │   ├── Agent.js
│   │   └── SavedProperty.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── properties.js
│   │   ├── users.js
│   │   └── agents.js
│   ├── middleware/
│   │   └── auth.js
│   ├── config/
│   │   └── database.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navigation.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── PropertyCard.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── PropertiesPage.jsx
│   │   │   ├── PropertyDetailsPage.jsx
│   │   │   ├── AuthPage.jsx
│   │   │   ├── AgentDashboard.jsx
│   │   │   ├── SavedPropertiesPage.jsx
│   │   │   └── AgentProfilePage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── stores/
│   │   │   └── authStore.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── .env.example
├── public/uploads/
├── package.json
└── README.md
`

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Cloudinary** - Image hosting (optional)
- **CORS** - Cross-origin requests
- **Multer** - File uploads

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Zustand** - State management
- **Leaflet** - Map integration
- **React Leaflet** - React wrapper for Leaflet
- **React Hot Toast** - Toast notifications

## Installation

### Prerequisites
- Node.js (v14+ recommended)
- MongoDB (local or Atlas)
- npm or yarn

### Setup

1. **Clone the repository**
`ash
cd "MERN-Real Estate Plarform"
`

2. **Install all dependencies**
`ash
npm run install-all
`

Or manually install each:

**Backend:**
`ash
cd backend
npm install
`

**Frontend:**
`ash
cd client
npm install
`

3. **Setup Environment Variables**

**Backend (.env)**
`
MONGODB_URI=mongodb://localhost:27017/real-estate
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
CLOUDINARY_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
`

**Frontend (.env)**
`
VITE_API_BASE_URL=http://localhost:5000
`

> Map integration uses Leaflet with OpenStreetMap tiles, so no Mapbox token is required.

## Running the Application

### Development Mode (Both Frontend & Backend)
`ash
npm run dev
`

### Frontend Only
`ash
npm run frontend
`

### Backend Only
`ash
npm run backend
`

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## API Endpoints

### Authentication
- POST /api/auth/register - Register new user
- POST /api/auth/login - Login user
- GET /api/auth/me - Get current user (protected)

### Properties
- GET /api/properties - Get all properties (with filters)
- GET /api/properties/:id - Get single property
- POST /api/properties - Create property (agent only)
- PUT /api/properties/:id - Update property (agent only)
- DELETE /api/properties/:id - Delete property (agent only)
- GET /api/properties/nearby/:longitude/:latitude - Get nearby properties

### Users
- GET /api/users/saved - Get saved properties (protected)
- POST /api/users/saved/:propertyId - Save property (protected)
- DELETE /api/users/saved/:propertyId - Remove saved property (protected)
- GET /api/users/profile/:userId - Get user profile
- PUT /api/users/profile - Update user profile (protected)

### Agents
- POST /api/agents/register - Register as agent (protected)
- GET /api/agents - Get all agents
- GET /api/agents/:id - Get agent profile
- GET /api/agents/dashboard/stats - Get agent stats (agent only)
- PUT /api/agents/profile - Update agent profile (agent only)

## Database Schema

### User
- name, email, password, phone, avatar
- role (buyer, agent, admin)
- savedProperties, isVerified
- timestamps

### Property
- title, description, type, price, currency
- bedrooms, bathrooms, area, areaUnit
- address (street, city, state, zipCode, country)
- location (geospatial point)
- images, amenities
- agent (reference to User)
- status (active, sold, pending, off-market)
- featured, views, rating
- reviews, timestamps

### Agent
- user (reference to User)
- licenseNumber, agency
- specializations, yearsExperience
- totalPropertiesSold, totalPropertiesListed
- avgRating, totalRatings
- properties (array of Property references)
- socialLinks, isApproved, timestamps

### SavedProperty
- user (reference to User)
- property (reference to Property)
- notes, createdAt

## Features in Detail

### Advanced Filtering
- Filter by property type, price range, bedrooms, bathrooms
- Filter by city and status
- Sort by newest, price, views
- Pagination support (12 items per page)

### Full-Text Search
- Search across title, description, and city
- MongoDB text indexes for efficient searching

### Geospatial Queries
- Find properties near a location
- Configurable search radius
- Returns nearest properties first

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (RBAC)
- Protected routes for agents and admin
- Automatic token refresh support

### Responsive Design
- Mobile-first approach
- Tailwind CSS grid system
- Touch-friendly interface
- Fast loading times

## Future Enhancements

- [ ] Email notifications for saved properties
- [ ] Advanced property comparison tool
- [ ] Virtual property tours
- [ ] Mortgage calculator
- [ ] Agent reviews and ratings
- [ ] Direct messaging between agents and buyers
- [ ] Property scheduling/appointments
- [ ] Advanced analytics dashboard
- [ ] Social sharing features
- [ ] Mobile app (React Native)

## Contributing

1. Fork the repository
2. Create a feature branch (git checkout -b feature/AmazingFeature)
3. Commit your changes (git commit -m 'Add some AmazingFeature')
4. Push to the branch (git push origin feature/AmazingFeature)
5. Open a Pull Request

## License

This project is licensed under the ISC License

## Support

For support, email support@realestate-platform.com or create an issue on GitHub.

---

Built with ❤️ using MERN Stack
