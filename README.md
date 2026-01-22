# Frontend Internship Assignment

A modern, fully responsive web application built with React, demonstrating best practices in frontend development including responsive design, form validation, API integration, and state management.

## 🚀 Features

### 1. **Responsive Webpage Development**
- Fully responsive design that adapts seamlessly across desktop, tablet, and mobile devices
- Modern UI with beautiful gradients, animations, and smooth transitions
- Mobile-first approach with hamburger menu for navigation

### 2. **User Authentication System**
- **Sign Up**: Create new accounts with email validation and password confirmation
- **Login**: Secure authentication with client-side validation
- **Form Validation**:
  - Email format validation
  - Password strength requirements (6-20 characters)
  - Duplicate email prevention
  - Real-time error messages
- **User Management**: Track registered users and manage sessions

### 3. **Single-Page Application (SPA)**
- Built with React Router for smooth navigation
- Dynamic data fetching from JSONPlaceholder API
- Beautiful card-based layout for displaying posts
- Loading states and error handling
- Scrollable container for better UX

### 4. **Todo Application**
- Add, complete, and delete tasks
- Filter tasks by: All, Active, or Completed
- Task counter and statistics
- Clear completed tasks functionality
- Persistent storage using localStorage
- Smooth animations and transitions
- Scrollable list container

## 🛠️ Tech Stack

- **React 18.2.0** - UI library
- **React Router DOM 6.22.0** - Client-side routing
- **Vite 5.0.0** - Build tool and dev server
- **CSS3** - Styling with modern features (gradients, animations, flexbox, grid)
- **LocalStorage** - Client-side data persistence

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend-internship-assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

## 🎯 Usage

### Development
```bash
npm run dev      # Start development server
```

### Build for Production
```bash
npm run build    # Build for production
npm run preview  # Preview production build
```

## 📁 Project Structure

```
frontend-internship-assignment/
├── src/
│   ├── components/
│   │   └── Loading.jsx          # Loading component
│   ├── pages/
│   │   ├── Home.jsx             # Home/Landing page
│   │   ├── Login.jsx             # Login/Signup page
│   │   ├── Dashboard.jsx        # Dashboard with API data
│   │   └── Todo.jsx              # Todo application
│   ├── App.jsx                   # Main app component with routing
│   ├── main.jsx                  # Entry point
│   └── styles.css                # Global styles
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── vite.config.js                # Vite configuration
└── README.md                     # This file
```

## ✨ Key Features Breakdown

### Home Page
- Hero section with gradient background
- Feature cards showcasing application capabilities
- Technology stack badges
- Fully responsive layout

### Authentication (Login/Signup)
- Toggle between Login and Sign Up modes
- Real-time form validation
- Password confirmation for signup
- Email uniqueness check
- Secure password storage (localStorage)
- Session management

### Dashboard
- Welcome message with user email
- Statistics cards (Total Posts, Registered Users)
- API data fetching from JSONPlaceholder
- Beautiful post cards with hover effects
- Scrollable container for posts
- Loading and error states

### Todo Application
- Add new tasks
- Mark tasks as complete/incomplete
- Delete tasks
- Filter by status (All/Active/Completed)
- Clear all completed tasks
- Task counter
- Empty state messages
- Persistent storage

## 🎨 Design Features

- **Modern UI/UX**: Clean, professional design
- **Responsive Design**: Works perfectly on all screen sizes
- **Smooth Animations**: Fade-in, slide, and hover effects
- **Custom Scrollbars**: Styled scrollbars for better aesthetics
- **Loading States**: Beautiful loading spinners
- **Error Handling**: User-friendly error messages
- **Accessibility**: Proper labels, ARIA attributes, and keyboard navigation

## 🔐 Authentication Flow

1. **Sign Up**:
   - Enter name, email, and password
   - Confirm password
   - System validates and creates account
   - Automatically logs in after signup

2. **Login**:
   - Enter registered email and password
   - System validates credentials
   - Creates session and redirects to dashboard

3. **Logout**:
   - Clears session from localStorage
   - Redirects to login page

## 📱 Responsive Breakpoints

- **Desktop**: Full layout with all features
- **Tablet** (≤768px): Adjusted layout, hamburger menu
- **Mobile** (≤480px): Stacked layout, optimized for small screens

## 🚀 Performance

- Fast page loads with Vite
- Optimized React components
- Efficient state management
- Minimal re-renders
- Lazy loading where applicable

## 📝 Notes

- All user data is stored in browser's localStorage
- No backend server required
- Perfect for demonstration and portfolio purposes
- Easy to extend with backend integration

## 🤝 Contributing

This is an internship assignment project. Feel free to fork and modify for your own use.

## 📄 License

This project is created for educational purposes.

---

**Built with ❤️ using React and Vite**
