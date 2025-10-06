import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase } from '@/lib/supabase'
import type { User } from '@supabase/supabase-js'

export const useAuthStore = defineStore('auth', () => {
    const user = ref<User | null>(null)
    const profile = ref<{ is_admin: boolean } | null>(null)
    const loading = ref(false)

    const isAuthenticated = computed(() => !!user.value)
    const isAdmin = computed(() => profile.value?.is_admin || false)

    const signUp = async (email: string, password: string) => {
        loading.value = true
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
            })

            if (error) throw error

            // Create profile
            if (data.user) {
                await supabase.from('profiles').insert({
                    id: data.user.id,
                    email: data.user.email!,
                    is_admin: false
                })
            }

            return { data, error: null }
        } catch (error) {
            return { data: null, error }
        } finally {
            loading.value = false
        }
    }

    const signIn = async (email: string, password: string) => {
        loading.value = true
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })
            return { data, error }
        } catch (error) {
            return { data: null, error }
        } finally {
            loading.value = false
        }
    }

    const signOut = async () => {
        loading.value = true
        try {
            const { error } = await supabase.auth.signOut()
            user.value = null
            profile.value = null
            return { error }
        } catch (error) {
            return { error }
        } finally {
            loading.value = false
        }
    }

    const loadProfile = async () => {
        if (!user.value) return

        const { data, error } = await supabase
            .from('profiles')
            .select('is_admin')
            .eq('id', user.value.id)
            .single()

        if (!error && data) {
            profile.value = data
        }
    }

    const initialize = async () => {
        const { data: { session } } = await supabase.auth.getSession()

        if (session?.user) {
            user.value = session.user
            await loadProfile()
        }

        supabase.auth.onAuthStateChange(async (event, session) => {
            if (session?.user) {
                user.value = session.user
                await loadProfile()
            } else {
                user.value = null
                profile.value = null
            }
        })
    }

    return {
        user,
        profile,
        loading,
        isAuthenticated,
        isAdmin,
        signUp,
        signIn,
        signOut,
        initialize
    }
})