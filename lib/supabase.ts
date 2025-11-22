import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Order {
  id: string
  order_type: 'free_sample' | 'paid'
  groom_name: string
  bride_name: string
  email?: string
  whatsapp?: string
  wedding_date?: string
  package_type?: string
  amount?: number
  payment_id?: string
  payment_status?: string
  customizations?: any
  status: 'pending' | 'processing' | 'completed' | 'delivered'
  created_at: string
  updated_at: string
}
