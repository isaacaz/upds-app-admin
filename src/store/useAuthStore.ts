import { create } from 'zustand'
import { mountStoreDevtool } from 'simple-zustand-devtools';

const initialState = {
    status: localStorage.getItem('auth') ? "pendiente" : "no autenticado",
    usuario: {},
}

export const useAuthStore = create<any>(
    (set: any) => ({
        ...initialState,
        setToken: (token: any) => set((state: any) => ({ ...state, token })),
        setUsuario: (usuario: any) => set((state: any) => ({ ...state, usuario })),
        setLogin: (data: any) => set(() => {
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
        setStatus: (status: any) => set((state: any) => ({ ...state, status }))
    }),
)

mountStoreDevtool('authStore', useAuthStore);