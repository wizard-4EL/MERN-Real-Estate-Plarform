# Real Estate Platform - Backend API

Express.js backend server for the MERN Real Estate Platform.

## Overview

This is the RESTful API backend that handles:
- User authentication and authorization
- Property management (CRUD operations)
- Advanced property filtering and search
- Agent management and dashboard
- Saved properties tracking
- Geospatial queries for nearby properties

## Installation

`ash
cd backend
npm install
`

## Environment Setup

Create a .env file in the backend directory:

`
MONGODB_URI=mongodb://localhost:27017/real-estate
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
CLOUDINARY_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
`

> Map integration uses Leaflet with OpenStreetMap tiles, so no Mapbox token is required.

## Running the Server

Development:
`ash
npm run dev
`

Production:
`ash
npm start
`

Server will run on http://localhost:5000

## API Routes

### Auth Routes (/api/auth)
- POST /register - Register new user
- POST /login - Login user
- GET /me - Get current user (protected)

### Property Routes (/api/properties)
- GET / - Get all properties with filters
- GET /:id - Get single property
- POST / - Create property (agent only)
- PUT /:id - Update property (agent only)
- DELETE /:id - Delete property (agent only)
- GET /nearby/:longitude/:latitude - Get nearby properties

### User Routes (/api/users)
- GET /saved - Get saved properties (protected)
- POST /saved/:propertyId - Save property (protected)
- DELETE /saved/:propertyId - Remove saved property (protected)
- GET /profile/:userId - Get user profile
- PUT /profile - Update user profile (protected)

### Agent Routes (/api/agents)
- POST /register - Register as agent (protected)
- GET / - Get all agents
- GET /:id - Get agent profile
- GET /dashboard/stats - Get agent stats (agent only)
- PUT /profile - Update agent profile (agent only)

## Database Models

### User Model
`javascript
{
  name: String,
  email: String (unique),
  password: String,
  phone: String,
  avatar: String,
  role: Enum ['buyer', 'agent', 'admin'],
  bio: String,
  company: String,
  isVerified: Boolean,
  savedProperties: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
`

### Property Model
`javascript
{
  title: String,
  description: String,
  type: Enum ['apartment', 'house', 'villa', 'condo', 'townhouse', 'land', 'commercial'],
  price: Number,
  currency: String,
  bedrooms: Number,
  bathrooms: Number,
  area: Number,
  areaUnit: Enum ['sqft', 'sqm'],
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  location: { type: Point, coordinates: [longitude, latitude] },
  images: [{ url: String, altText: String }],
  amenities: [String],
  agent: ObjectId (ref: User),
  status: Enum ['active', 'sold', 'pending', 'off-market'],
  featured: Boolean,
  views: Number,
  rating: Number,
  reviews: [{ user: ObjectId, text: String, rating: Number }],
  createdAt: Date,
  updatedAt: Date
}
`

### Agent Model
`javascript
{
  user: ObjectId (ref: User),
  licenseNumber: String (unique),
  agency: String,
  specializations: [String],
  yearsExperience: Number,
  totalPropertiesSold: Number,
  totalPropertiesListed: Number,
  avgRating: Number,
  totalRatings: Number,
  properties: [ObjectId],
  socialLinks: {
    facebook: String,
    instagram: String,
    twitter: String,
    linkedin: String
  },
  isApproved: Boolean,
  createdAt: Date,
  updatedAt: Date
}
`

### SavedProperty Model
`javascript
{
  user: ObjectId (ref: User),
  property: ObjectId (ref: Property),
  notes: String,
  createdAt: Date
}
`

## Middleware

### Authentication Middleware (middleware/auth.js)
- Verifies JWT tokens
- Extracts user info from token
- Protects routes

### Role-based Access Control
- uth - Requires authentication
- gentOnly - Requires agent role
- dminOnly - Requires admin role

## Query Filters

### Property Filtering
- 	ype - Property type
- minPrice - Minimum price
- maxPrice - Maximum price
- edrooms - Minimum bedrooms
- athrooms - Minimum bathrooms
- city - City name (regex search)
- status - Property status
- eatured - Featured only
- search - Full-text search
- page - Page number (default: 1)
- limit - Items per page (default: 12)
- sortBy - Sort field (default: -createdAt)

## Dependencies

- express - Web framework
- mongoose - MongoDB ODM
- bcryptjs - Password hashing
- jsonwebtoken - JWT handling
- cors - Cross-origin requests
- dotenv - Environment variables
- multer - File uploads
- cloudinary - Image hosting
- axios - HTTP client

## Error Handling

All API responses follow a consistent format:

Success:
`json
{
  "message": "Success message",
  "data": {}
}
`

Error:
`json
{
  "message": "Error message",
  "error": "Detailed error info"
}
`

HTTP Status Codes:
- 200 - OK
- 201 - Created
- 400 - Bad Request
- 401 - Unauthorized
- 403 - Forbidden
- 404 - Not Found
- 500 - Server Error

## Testing

You can use Postman, curl, or any HTTP client to test the API:

`ash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "buyer"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# Get all properties
curl http://localhost:5000/api/properties

# Get filtered properties
curl 'http://localhost:5000/api/properties?type=apartment&minPrice=100000&maxPrice=500000&bedrooms=2'
`

## MongoDB Setup

### Local MongoDB
`ash
# On Windows
mongod

# On macOS
brew services start mongodb-community
`

### MongoDB Atlas (Cloud)
1. Create account at mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Add to .env as MONGODB_URI

## Security Features

- Password hashing with bcryptjs
- JWT authentication
- Environment variable protection
- CORS policy enforcement
- Request validation
- Role-based access control

## Development Tips

1. Use MongoDB Compass to visualize data
2. Use Postman for API testing
3. Check console logs for debugging
4. Monitor MongoDB queries in Atlas

## Performance Optimization

- Database indexes on frequently queried fields
- Text indexes for full-text search
- Geospatial indexes for location queries
- Pagination for large result sets
- Request caching (future enhancement)

---

For more details, see the main README.md
