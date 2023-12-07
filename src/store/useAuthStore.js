import { create } from 'zustand'
import { mountStoreDevtool } from 'simple-zustand-devtools';

const initialState = {
    status: localStorage.getItem('auth') ? "pendiente" : "no autenticado",
    usuario: {},
}

export const useAuthStore = create(
    (set) => ({
        ...initialState,
        setToken: (token) => set(state => ({ ...state, token })),
        setUsuario: (usuario) => set(state => ({ ...state, usuario })),
        setLogin: (data) => set(() => {
            localStorage.setItem('auth', 'true')
            return {
                status: "autenticado",
                usuario: data
            }
        }),
        setLogout: () => {
            localStorage.removeItem('auth')
            return set(() => ({ ...initialState, status: "no autenticado" }))
        },
        setStatus: (status) => set(state => ({ ...state, status }))
    }),
)

mountStoreDevtool('authStore', useAuthStore);