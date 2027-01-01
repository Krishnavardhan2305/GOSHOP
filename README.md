# GoShop – Full-Stack E-Commerce Application

GoShop is a full-stack e-commerce web application built using the MERN stack. It provides a platform where users can browse products, manage their shopping cart, place orders, and track purchases. It also includes an admin dashboard for managing products, users, orders, and store statistics.

## Features

### User Features
- User registration with OTP verification.
- Secure user login and logout using JWT authentication with HTTP-only cookies.
- Browse and view product details.
- Add products to the shopping cart.
- Update product quantities and remove items from the cart.
- Persistent cart state using Redux Persist.
- Secure checkout and order placement.
- View personal order history.

### Admin Features
- Admin dashboard with store statistics.
- Add, update, and delete products.
- Upload product images using Cloudinary.
- View and manage customer orders.
- Update order statuses.
- View registered users and their details.

### Additional Features
- Responsive user interface.
- Protected routes and role-based access control.
- Toast notifications for user feedback.
- RESTful API architecture.
- Payment integration using Razorpay.

## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- DaisyUI
- React Router DOM
- Redux Toolkit
- Redux Persist
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Multer
- Cloudinary
- Nodemailer
- Razorpay

## Project Structure

```text
GoShop/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── pages/
│       ├── redux/
│       │   ├── cartSlice.js
│       │   └── store.js
│       ├── utils/
│       │   └── constant.js
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
└── backend/
    ├── config/
    ├── controller/
    ├── middleware/
    ├── model/
    ├── routes/
    ├── utils/
    ├── server.js
    └── package.json
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd GoShop
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret

CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret

# Add your email and payment gateway credentials
# according to your backend configuration.
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Configure the backend API URL in your frontend constants file:

```js
export const USER_API = "http://localhost:5000/api/auth";
export const PRODUCT_API = "http://localhost:5000/api/products";
export const ORDER_API = "http://localhost:5000/api/order";
export const ADMIN_API = "http://localhost:5000/api/admin";
export const PAYMENT_API = "http://localhost:5000/api/payment";
```

Start the frontend:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/verify-otp` | Verify OTP |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/logout` | User logout |
| GET | `/api/auth/me` | Get current authenticated user |
| GET | `/api/auth/users` | Get users (Admin) |

### Products

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product details |
| POST | `/api/products/create` | Create a product (Admin) |
| PUT | `/api/products/:id` | Update a product (Admin) |
| DELETE | `/api/products/:id` | Delete a product (Admin) |

### Orders

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/order` | Place an order |
| GET | `/api/order/myorders` | Get user's orders |
| GET | `/api/order` | Get all orders (Admin) |
| PUT | `/api/order/:id/status` | Update order status (Admin) |

### Admin

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/stats` | Get dashboard statistics |
| GET | `/api/admin/users` | Get registered users |

## Security

- JWT-based authentication using HTTP-only cookies.
- Password hashing using bcryptjs.
- Authentication middleware for protected routes.
- Role-based access control for admin operations.
- Sensitive credentials stored in environment variables.
- Backend-side authentication and authorization checks.


## Author
KRISHNA VARDHAN
---
**GoShop – A complete shopping experience built with the MERN stack.**
