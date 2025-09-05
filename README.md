# Employee Management System

A secure, modern web application built with React and Supabase that allows administrators to perform CRUD operations on employee records with proper authentication and authorization.

![Employee Management System](https://img.shields.io/badge/React-18-blue) ![Supabase](https://img.shields.io/badge/Supabase-Database-green) ![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

- 🔐 **Secure Authentication** - Admin-only access with Supabase Auth
- 👥 **Employee Management** - Full CRUD operations for employee records
- 🔍 **Search & Filter** - Find employees quickly with search functionality
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices
- ✅ **Form Validation** - Comprehensive client-side validation
- 🛡️ **Row Level Security** - Database-level security with Supabase RLS
- 🎨 **Modern UI** - Clean, professional interface with smooth animations
- 🚀 **Production Ready** - Optimized for deployment

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router, CSS3
- **Backend**: Supabase (PostgreSQL, Auth, RLS)
- **Deployment**: Ready for Vercel, Netlify, or any static hosting

## 📋 Prerequisites

- Node.js 16+ and npm
- Supabase account and project

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/employee-management-system.git
cd employee-management-system
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Supabase Setup

1. **Create a Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Wait for the project to be ready

2. **Set Up Database Schema**
   - Go to your project's **SQL Editor**
   - Copy and paste the contents of `database-setup.sql`
   - Click **Run** to execute the script

3. **Create Admin User**
   - Go to **Authentication** → **Users**
   - Click **Add User** and create an admin account
   - Copy the **User ID** from the users table

4. **Add User to Admin Table**
   - Go to **SQL Editor** and run:
   ```sql
   INSERT INTO admin_users (user_id, role) VALUES 
   ('your-user-id-here', 'admin');
   ```

### 4. Environment Configuration

1. **Copy Environment File**
   ```bash
   cp env.example .env
   ```

2. **Get Supabase Credentials**
   - Go to **Settings** → **API** in your Supabase project
   - Copy the **Project URL** and **anon public** key

3. **Update .env File**
   ```env
   REACT_APP_SUPABASE_URL=https://your-project.supabase.co
   REACT_APP_SUPABASE_ANON_KEY=your_anon_key_here
   ```

### 5. Run the Application

```bash
npm start
```

The application will be available at `http://localhost:3000`

## Database Schema

### Employees Table
- `id` - UUID primary key
- `first_name` - Employee's first name
- `last_name` - Employee's last name
- `email` - Unique email address
- `phone` - Phone number (optional)
- `position` - Job position
- `department` - Department
- `salary` - Annual salary (optional)
- `hire_date` - Date of hire
- `status` - active/inactive/terminated
- `created_at` - Record creation timestamp
- `updated_at` - Last update timestamp
- `created_by` - Admin user who created the record

### Admin Users Table
- `id` - UUID primary key
- `user_id` - References auth.users
- `role` - admin/super_admin
- `created_at` - Record creation timestamp

## Security Features

- **Row Level Security (RLS)** - Database-level access control
- **Admin-only Access** - Only authenticated admin users can access the system
- **Input Validation** - Client-side validation for all forms
- **Secure Authentication** - Supabase Auth with email/password
- **Protected Routes** - React Router protection for authenticated users

## 📖 Usage

1. **Login** - Use your admin credentials to access the system
2. **View Employees** - See all employees in a responsive card layout
3. **Add Employee** - Click "Add Employee" to create new records
4. **Edit Employee** - Click "Edit" on any employee card to modify details
5. **Delete Employee** - Click "Delete" to remove an employee (with confirmation)
6. **Search** - Use the search bar to find employees by name, email, position, or department

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables:
     - `REACT_APP_SUPABASE_URL`
     - `REACT_APP_SUPABASE_ANON_KEY`
   - Deploy!

### Netlify

1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `build` folder
   - Add environment variables in Site Settings
   - Deploy!

### Other Platforms

The app is a standard React application and can be deployed to any static hosting service.

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/
│   ├── Auth/           # Authentication components
│   ├── Employee/       # Employee management components
│   └── Layout/         # Layout and navigation components
├── contexts/           # React contexts (Auth)
├── lib/               # Supabase configuration
├── services/          # API service functions
└── App.js            # Main application component
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. **Fork the repository**
2. **Create your feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit your changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to the branch** (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Common Issues

1. **"Invalid API key" error**
   - Make sure your `.env` file has the correct Supabase anon key
   - Verify the key is from the correct project

2. **"Access Denied" after login**
   - Ensure your user is added to the `admin_users` table
   - Check that the user ID matches exactly

3. **Database connection issues**
   - Verify your Supabase URL is correct
   - Check that the database schema is properly set up

### Getting Help

- 📖 Check the [documentation](https://supabase.com/docs)
- 🐛 [Open an issue](https://github.com/yourusername/employee-management-system/issues)
- 💬 [Start a discussion](https://github.com/yourusername/employee-management-system/discussions)

## 🙏 Acknowledgments

- [Supabase](https://supabase.com) for the amazing backend platform
- [React](https://reactjs.org) for the frontend framework
- [Create React App](https://create-react-app.dev) for the project setup

---

⭐ **Star this repository if you found it helpful!**

