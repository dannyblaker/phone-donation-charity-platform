import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '@/lib/supabase'
import type { Database } from '@/lib/supabase'

type Donation = Database['public']['Tables']['donations']['Row']
type DonationInsert = Database['public']['Tables']['donations']['Insert']

export const useDonationsStore = defineStore('donations', () => {
    const donations = ref<Donation[]>([])
    const loading = ref(false)

    const generateUniqueCode = () => {
        return 'DON-' + Math.random().toString(36).substr(2, 9).toUpperCase()
    }

    const createDonation = async (donationData: Omit<DonationInsert, 'unique_code' | 'user_id'>) => {
        loading.value = true
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('User not authenticated')

            const uniqueCode = generateUniqueCode()

            const { data, error } = await supabase
                .from('donations')
                .insert({
                    ...donationData,
                    user_id: user.id,
                    unique_code: uniqueCode,
                    status: 'pending'
                })
                .select()
                .single()

            if (error) throw error

            donations.value.push(data)
            return { data, error: null }
        } catch (error) {
            return { data: null, error }
        } finally {
            loading.value = false
        }
    }

    const fetchUserDonations = async () => {
        loading.value = true
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('User not authenticated')

            const { data, error } = await supabase
                .from('donations')
                .select('*')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false })

            if (error) throw error

            donations.value = data || []
            return { data, error: null }
        } catch (error) {
            return { data: null, error }
        } finally {
            loading.value = false
        }
    }

    const fetchAllDonations = async () => {
        loading.value = true
        try {
            const { data, error } = await supabase
                .from('donations')
                .select(`
          *,
          profiles (
            email
          )
        `)
                .order('created_at', { ascending: false })

            if (error) throw error

            return { data, error: null }
        } catch (error) {
            return { data: null, error }
        } finally {
            loading.value = false
        }
    }

    const updateDonationStatus = async (id: string, status: 'pending' | 'received' | 'given_away') => {
        loading.value = true
        try {
            const { data, error } = await supabase
                .from('donations')
                .update({ status, updated_at: new Date().toISOString() })
                .eq('id', id)
                .select()
                .single()

            if (error) throw error

            return { data, error: null }
        } catch (error) {
            return { data: null, error }
        } finally {
            loading.value = false
        }
    }

    return {
        donations,
        loading,
        createDonation,
        fetchUserDonations,
        fetchAllDonations,
        updateDonationStatus
    }
})