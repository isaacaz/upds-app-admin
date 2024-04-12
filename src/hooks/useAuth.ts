import { useState } from 'react'
import { toast } from "react-hot-toast"
import { login, logout } from "../services"
import { useAuthStore } from '../store/useAuthStore.js'

export const useAuth = () => {
    const { setLogin, setLogout, status, usuario } = useAuthStore()

    const [isLoading, setIsLoading] = useState(false)

    const onLogin = async (data: any) => {
        setIsLoading(true)

        if (data.recordarUsuario) {
            localStorage.setItem('usuario', data.email)
        } else {
            localStorage.removeItem('usuario')
        }

        try {
            const response = await toast.promise(login(data), {
                loading: "Autenticando",
                success: 'Has iniciado sesion correctamente!',
                error: (e) => {
                    return e.message
                },
            })

            setLogin(response.user)
        } finally {
            setIsLoading(false)
        }
    }

    const onRefresh = async (data: any) => {
        if (!data.email) return

        const { uid, email } = data

        const user = {
            id: uid,
            email
        }

        setLogin(user)
    }

    const onLogout = async () => {
        await logout()
        setLogout()
    }

    return {
        usuario,
        setLogout,
        status,
        isLoading,
        onLogin,
        onRefresh,
        onLogout
    }
}