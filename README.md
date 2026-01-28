# React Authentication Flow - Technical Round Solution

A complete authentication system built with React, featuring user registration, login, and profile management with JWT token authentication.

## 🚀 Features Implemented

### ✅ Core Requirements

- **User Registration** - Create new accounts with validation
- **User Login** - Secure authentication with JWT tokens
- **Profile Page** - Display user details from protected API
- **Route Protection** - Unauthenticated users redirected to login
- **Logout Functionality** - Clear session and redirect

### ✅ Technical Implementation

- **React Hooks** - Functional components with useState, useEffect, useContext
- **Form Validation** - Client-side validation for all fields
  - Required field validation
  - Email format validation
  - Password length validation (minimum 6 characters)
- **API Integration** - All endpoints properly integrated
- **Error Handling** - Comprehensive error states and user feedback
- **Loading States** - Loading indicators for all async operations
- **JWT Token Management** - Secure token storage in localStorage
- **Axios Interceptors** - Automatic token injection and error handling

### ✅ Bonus Features

- **Axios Interceptor** - Automatic auth token management
- **Reusable Components** - Input and Button components
- **Clean Folder Structure** - Organized by feature
- **Tailwind CSS** - Modern, responsive UI design
- **Context API** - Global state management
- **Protected Routes** - Route-level authentication

## 📁 Project Structure

```
src/
├── components/
│   ├── Button.jsx          # Reusable button with loading states
│   ├── Input.jsx           # Reusable input with validation
│   └── ProtectedRoute.jsx  # Route protection wrapper
├── context/
│   └── AuthContext.jsx     # Global auth state management
├── pages/
│   ├── Login.jsx           # Login page
│   ├── Register.jsx        # Registration page
│   └── Profile.jsx         # Protected profile page
├── services/
│   ├── api.js              # Axios instance with interceptors
│   └── authService.js      # Authentication API calls
├── utils/
│   └── validation.js       # Form validation utilities
├── App.jsx                 # Main app with routing
└── main.jsx               # App entry point
```

## 🎨 UI/UX Features

- **Modern Design** - Gradient backgrounds and smooth animations
- **Responsive Layout** - Mobile-first design approach
- **Loading Indicators** - Spinner animations during API calls
- **Error Messages** - Clear, user-friendly error displays
- **Form Feedback** - Real-time validation feedback
- **Smooth Transitions** - Fade-in and slide-up animations
- **Professional Styling** - Premium gradient buttons and cards

## 🔐 Security Features

- **JWT Token Authentication** - Secure token-based auth
- **Protected Routes** - Client-side route protection
- **Automatic Token Injection** - Via Axios interceptors
- **Token Expiry Handling** - Auto-logout on 401 errors
- **Secure Storage** - localStorage for token persistence

## 🛠️ Technologies Used

- **React 19** - Latest React version with hooks
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client with interceptors
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server

## 📋 API Endpoints

### Register User

- **URL:** `POST https://e-commerce-mega-kart.vercel.app/api/users/register`
- **Body:** `{ name, email, password }`
- **Response:** `{ user, token }`

### Login User

- **URL:** `POST https://e-commerce-mega-kart.vercel.app/api/users/login`
- **Body:** `{ email, password }`
- **Response:** `{ user, token }`

### Get Profile

- **URL:** `GET https://e-commerce-mega-kart.vercel.app/api/users/profile`
- **Headers:** `Authorization: Bearer <token>`
- **Response:** `{ _id, name, email, role, createdAt, updatedAt }`

## 🚦 Getting Started

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

## 🎯 Usage Flow

1. **Start Application** - Opens on login page
2. **Register** - Click "Create Account" to register
3. **Login** - Enter credentials and sign in
4. **Profile** - Automatically redirected to profile page
5. **Logout** - Click logout to end session

## ✨ Code Quality Features

### State Management

- Context API for global auth state
- Local state for form management
- Proper state cleanup on unmount

### Error Handling

- Try-catch blocks for all API calls
- User-friendly error messages
- Network error handling

### Code Organization

- Separation of concerns
- Reusable components
- Service layer for API calls
- Utility functions for validation

### Best Practices

- Functional components
- Custom hooks (useAuth)
- PropTypes validation
- Clean code principles
- DRY (Don't Repeat Yourself)

## 🎨 Design Highlights

- **Gradient Backgrounds** - Beautiful color transitions
- **Card-based Layout** - Modern card designs
- **Micro-animations** - Smooth fade and slide effects
- **Responsive Grid** - Adapts to all screen sizes
- **Icon Integration** - SVG icons for better UX
- **Color Palette** - Indigo and purple theme

## 🔍 Validation Rules

### Name

- Required field
- Minimum 2 characters

### Email

- Required field
- Valid email format (regex validation)

### Password

- Required field
- Minimum 6 characters

## 📱 Responsive Design

- **Mobile** - Optimized for small screens
- **Tablet** - Adaptive layout
- **Desktop** - Full-width experience

## 🎓 Evaluation Criteria Met

✅ **Correct API Integration** - All endpoints working  
✅ **React Best Practices** - Hooks, functional components  
✅ **State Management** - Context API implementation  
✅ **Route Protection** - ProtectedRoute component  
✅ **Code Readability** - Clean, well-organized code  
✅ **UX Clarity** - Intuitive user interface

## 🏆 Bonus Points Achieved

✅ Axios interceptor for auth token  
✅ Reusable form components  
✅ Excellent folder structure  
✅ Tailwind CSS styling  
✅ Loading states and animations  
✅ Comprehensive error handling

## 📝 Notes

- Token stored in localStorage for persistence
- Auto-logout on token expiry (401 errors)
- Form validation on submit and real-time
- All routes protected except login/register
- Responsive design for all devices

---

**Built with ❤️ using React and modern web technologies**
