import { createClient } from '@supabase/supabase-js'

// Supabase configuration
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://yhajxqfbwcboflmhsieh.supabase.co'
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database schema setup (run this in your Supabase SQL editor)
export const setupDatabase = async () => {
  const { data, error } = await supabase.rpc('setup_employee_schema')
  if (error) {
    console.error('Error setting up database:', error)
  }
  return { data, error }
}

