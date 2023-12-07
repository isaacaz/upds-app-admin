
import { Toaster } from 'react-hot-toast'
import { useLayout } from '../hooks'

export const Toast = () => {
    const { layoutConfig } = useLayout()

    const toastDark = {
        borderRadius: '10px',
        background: '#071426',
        color: '#fff',
        border: "1px solid #14396d"
    }

    return (
        <Toaster toastOptions={{ style: layoutConfig.theme == "dark" ? toastDark : {} }} />
    )
}
