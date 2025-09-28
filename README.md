# Electronic & Gadgets Sales Platform

A complete full-stack e-commerce platform for electronics and gadgets with separate admin and user interfaces.

## ✨ Features

### 🛍️ User Features
- User registration and authentication
- Product browsing with search and filters
- Shopping cart management
- Wishlist functionality
- Secure checkout process
- Order tracking
- User profile management
- Product reviews and ratings

### 🔧 Admin Features
- Admin authentication
- Product management (CRUD operations)
- Category management
- User management
- Order management and status updates
- Inventory tracking
- Sales analytics and reports
- Dashboard with key metrics

## 🚀 Tech Stack

- **Frontend**: React.js with TypeScript
- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Token)
- **API Communication**: Axios
- **UI Framework**: React Bootstrap
- **Icons**: React Icons
- **File Upload**: Multer
- **State Management**: React Context API
- **Data Fetching**: TanStack Query

## 📁 Project Structure

```
pranitha/
├── backend/                 # Node.js/Express API server
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── controllers/        # Route controllers
│   ├── utils/              # Utility functions
│   ├── uploads/            # File uploads directory
│   ├── scripts/            # Setup scripts
│   └── index.js            # Server entry point
├── user-frontend/          # React.js user interface
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React contexts
│   │   ├── services/       # API services
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Utility functions
│   └── public/             # Public assets
└── admin-frontend/         # React.js admin dashboard
    ├── src/
    │   ├── components/     # Admin components
    │   ├── pages/          # Admin pages
    │   ├── context/        # Admin contexts
    │   ├── services/       # Admin API services
    │   ├── types/          # TypeScript types
    │   └── utils/          # Utility functions
    └── public/             # Public assets
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd pranitha
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create environment file
cp .env.example .env
# Edit .env with your MongoDB connection string and JWT secret

# Initialize database with default data
npm run setup

# Start development server
npm run dev
```

### 3. User Frontend Setup
```bash
cd user-frontend
npm install

# Create environment file
cp .env.example .env
# Edit .env with your API URL

# Start development server
npm start
```

### 4. Admin Frontend Setup
```bash
cd admin-frontend
npm install

# Create environment file
cp .env.example .env
# Edit .env with your API URL

# Start development server (on port 3001)
PORT=3001 npm start
```

## 📋 Environment Variables

### Backend (.env)
```env
# Database
MONGODB_URI=mongodb://localhost:27017/electronics-store

# JWT
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=development

# Admin Default Credentials
ADMIN_EMAIL=admin@electronics.com
ADMIN_PASSWORD=admin123

# File Upload
MAX_FILE_SIZE=5000000
ALLOWED_FILE_TYPES=image/jpeg,image/jpg,image/png,image/gif
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_APP_NAME=ElectroStore
```

## 🚀 Running the Application

1. **Start MongoDB** (if running locally)
2. **Start Backend**: `cd backend && npm run dev` (Port 5000)
3. **Start User Frontend**: `cd user-frontend && npm start` (Port 3000)
4. **Start Admin Frontend**: `cd admin-frontend && PORT=3001 npm start` (Port 3001)

## 🔐 Default Admin Credentials

- **Email**: admin@electronics.com
- **Password**: admin123

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/admin-login` - Admin login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:slug` - Get category by slug
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/cancel` - Cancel order

### Cart & Wishlist
- `GET /api/users/cart` - Get user cart
- `POST /api/users/cart` - Add to cart
- `PUT /api/users/cart/:productId` - Update cart item
- `DELETE /api/users/cart/:productId` - Remove from cart
- `GET /api/users/wishlist` - Get wishlist
- `POST /api/users/wishlist` - Add to wishlist

## 🎨 UI Features

### User Interface
- Responsive design with Bootstrap
- Product search and filtering
- Shopping cart with real-time updates
- User authentication forms
- Order history and tracking
- Product reviews and ratings

### Admin Interface
- Dashboard with analytics
- Product management with image upload
- Category management
- Order status management
- User management
- Sales reports

## 🧪 Testing

Use Postman or similar tools to test API endpoints:

1. **Test Backend**: `GET http://localhost:5000/`
2. **Admin Login**: `POST http://localhost:5000/api/auth/admin-login`
3. **Get Products**: `GET http://localhost:5000/api/products`

## 🚀 Deployment

### Backend Deployment Options
- **Render**: Connect GitHub repo for automatic deployment
- **Railway**: Simple Node.js deployment
- **Cyclic**: Serverless Node.js hosting
- **Heroku**: Traditional PaaS deployment

### Frontend Deployment Options
- **Vercel**: Connect GitHub repo for automatic deployment
- **Netlify**: Drag & drop or Git integration
- **GitHub Pages**: Static site hosting

### Database
- **MongoDB Atlas**: Cloud MongoDB service (recommended)
- **Local MongoDB**: For development only

## 🔧 Development Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run setup` - Initialize database with default data

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## 📚 Additional Information

### Default Categories
The setup script creates these default categories:
- Smartphones
- Laptops
- Tablets
- Headphones
- Smart Watches
- Gaming
- Accessories

### Key Features Implemented
✅ User registration and authentication  
✅ Admin authentication and dashboard  
✅ Product CRUD operations  
✅ Category management  
✅ Shopping cart functionality  
✅ Order management  
✅ File upload for product images  
✅ Search and filtering  
✅ Responsive design  
✅ API documentation  

### Future Enhancements
- Payment gateway integration
- Email notifications
- Advanced analytics
- Product recommendations
- Social media integration
- Mobile app development

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support, email support@electrostore.com or create an issue in the repository.