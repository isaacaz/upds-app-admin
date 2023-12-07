import { useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BiLogOut, } from 'react-icons/bi'
import { Button } from 'primereact/button'
import { Menu } from 'primereact/menu'
import { Avatar } from 'primereact/avatar'
import { useAuth } from '../hooks'

export const ProfileAuth = () => {
    const { onLogout, usuario } = useAuth()

    const navigate = useNavigate()

    const menu = useRef(null);

    const items = [
        {
            label: `${usuario.email}`,
            items: [
                {
                    label: 'Cerrar Sesion',
                    icon: <BiLogOut className="mr-2" size={18} />,
                    command: () => {
                        onLogout()
                        navigate("/")
                    }
                }
            ]
        }
    ];

    return (
        <>
            <Menu model={items} popup ref={menu} className='w-auto' />
            {usuario.id ?
                <Avatar label={`${usuario.email.split("")[0]}`}
                    size="large"
                    style={{ backgroundColor: '#2196F3', color: '#ffffff' }}
                    shape="circle"
                    onClick={(e) => menu?.current?.toggle(e)} />
                :
                <Link to="auth/login">
                    <Button label="Iniciar Sesion" rounded className="border-none font-light line-height-2 "></Button>
                </Link>
            }
        </>
    )
}
