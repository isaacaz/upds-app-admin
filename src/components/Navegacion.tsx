import { useLocation, useNavigate } from 'react-router-dom'
import { capitalize } from '../helpers'
import { BreadCrumb } from 'primereact/breadcrumb'



const Navegacion = ({ className, inicio = "" }) => {
    const location = useLocation()
    const navigate = useNavigate()

    const urls = location.pathname.split("/")

    const urlsParsed = urls.filter(url => url !== "" && !url.startsWith('home'))

    const items = urlsParsed.map((url, i) => {
        return {
            label: capitalize(url.replace("/", "").replace(/-/g, " ")),
            command: () => i + 1 == urlsParsed.length ? null : navigate(url)
        }
    })

    const home = { icon: 'pi pi-home', command: () => navigate(inicio) }

    return (
        <BreadCrumb className={className} model={items} home={home} />
    )
}

export default Navegacion