import { create } from 'zustand'
import { mountStoreDevtool } from 'simple-zustand-devtools';
import { persist, createJSONStorage } from 'zustand/middleware'

export const useConfigPage = create(
    persist(
        (set) => ({
            layout: "list",
            title: "Proyectos añadidos recientemente",
            toggleLayout: () => set(state => ({ layout: state.layout == "list" ? "grid" : "list" })),
            setTitle: (title) => set(state => ({ ...state, title })),
        }),
        {
            name: "configPage",
            storage: createJSONStorage(() => localStorage)
        }
    )
)

mountStoreDevtool('configPage', useConfigPage);