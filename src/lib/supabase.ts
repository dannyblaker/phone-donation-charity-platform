import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Database {
    public: {
        Tables: {
            donations: {
                Row: {
                    id: string
                    user_id: string
                    brand: string
                    model: string
                    condition: string
                    donation_method: 'mail' | 'drop_off'
                    unique_code: string
                    status: 'pending' | 'received' | 'given_away'
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    brand: string
                    model: string
                    condition: string
                    donation_method: 'mail' | 'drop_off'
                    unique_code: string
                    status?: 'pending' | 'received' | 'given_away'
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    brand?: string
                    model?: string
                    condition?: string
                    donation_method?: 'mail' | 'drop_off'
                    unique_code?: string
                    status?: 'pending' | 'received' | 'given_away'
                    created_at?: string
                    updated_at?: string
                }
            }
            profiles: {
                Row: {
                    id: string
                    email: string
                    is_admin: boolean
                    created_at: string
                }
                Insert: {
                    id: string
                    email: string
                    is_admin?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    email?: string
                    is_admin?: boolean
                    created_at?: string
                }
            }
        }
    }
}