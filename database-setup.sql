-- Employee Management System Database Setup
-- Run this in your Supabase SQL editor

-- Create employees table
CREATE TABLE IF NOT EXISTS employees (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  position VARCHAR(100) NOT NULL,
  department VARCHAR(100) NOT NULL,
  salary DECIMAL(10,2),
  hire_date DATE NOT NULL,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'terminated')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id)
);

-- Create admin_users table for authentication
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) UNIQUE NOT NULL,
  role VARCHAR(50) DEFAULT 'admin' CHECK (role IN ('admin', 'super_admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on employees table
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;

-- Enable RLS on admin_users table
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Create policies for employees table
CREATE POLICY "Only admins can view employees" ON employees
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE admin_users.user_id = auth.uid()
    )
  );

CREATE POLICY "Only admins can insert employees" ON employees
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE admin_users.user_id = auth.uid()
    )
  );

CREATE POLICY "Only admins can update employees" ON employees
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE admin_users.user_id = auth.uid()
    )
  );

CREATE POLICY "Only admins can delete employees" ON employees
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE admin_users.user_id = auth.uid()
    )
  );

-- Create policies for admin_users table
CREATE POLICY "Users can view their own admin record" ON admin_users
  FOR SELECT USING (user_id = auth.uid());

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_employees_updated_at 
  BEFORE UPDATE ON employees 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- Create function to set created_by
CREATE OR REPLACE FUNCTION set_created_by()
RETURNS TRIGGER AS $$
BEGIN
  NEW.created_by = auth.uid();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically set created_by
CREATE TRIGGER set_employees_created_by 
  BEFORE INSERT ON employees 
  FOR EACH ROW 
  EXECUTE FUNCTION set_created_by();

-- To add admin users:
-- 1. Create a user through Supabase Authentication
-- 2. Get the user ID from auth.users table
-- 3. Insert into admin_users table:
-- INSERT INTO admin_users (user_id, role) VALUES 
-- ('your-actual-user-id-here', 'admin');

-- Insert some sample employees (optional)
INSERT INTO employees (first_name, last_name, email, phone, position, department, salary, hire_date) VALUES
('John', 'Doe', 'john.doe@company.com', '+1-555-0123', 'Software Engineer', 'Engineering', 75000.00, '2023-01-15'),
('Jane', 'Smith', 'jane.smith@company.com', '+1-555-0124', 'Product Manager', 'Product', 85000.00, '2022-11-20'),
('Mike', 'Johnson', 'mike.johnson@company.com', '+1-555-0125', 'HR Specialist', 'Human Resources', 60000.00, '2023-03-10')
ON CONFLICT (email) DO NOTHING;

