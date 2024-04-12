import { create } from 'zustand'
import { mountStoreDevtool } from 'simple-zustand-devtools';
import { persist, createJSONStorage } from 'zustand/middleware'

export const useConfigPage = create(
    persist(
        (set) => ({
            layout: "list",
            title: "Proyectos añadidos recientemente",
            toggleLayout: () => set((state: any) => ({ layout: state.layout == "list" ? "grid" : "list" })),
            setTitle: (title: any) => set((state: any) => ({ ...state, title })),
        }),
        {
            name: "configPage",
            storage: createJSONStorage(() => localStorage)
        }
    )
)

mountStoreDevtool('configPage', useConfigPage);