import { useForm, Controller } from 'react-hook-form'
import { InputText } from 'primereact/inputtext'
import { Checkbox } from 'primereact/checkbox'
import { Button } from 'primereact/button'
import { classNames } from 'primereact/utils'
import { useAuth, useLayout } from '../../hooks'

const Login = () => {
    const { layoutConfig } = useLayout()
    const { onLogin, isLoading } = useAuth()

    const recordoUsuario = localStorage.getItem('usuario')

    const {
        register,
        formState: { errors },
        handleSubmit,
        control
    } = useForm({
        mode: "onChange", defaultValues: {
            email: recordoUsuario ? localStorage.usuario : "",
            recordarUsuario: !!recordoUsuario
        }
    })

    const onSubmit = (data) => {
        onLogin(data)
    }

    return (
        <>
            <div className="flex align-items-center justify-content-center" style={{ minHeight: "100vh" }}>
                <div className="surface-card p-4 shadow-2 border-round w-full lg:w-6">
                    <div className="text-center mb-5 flex flex-column align-items-center">
                        <img
                            src={`/AppUpds/img/logo-${layoutConfig.theme}.png`} alt="hyper" height={50} width={50} className="mb-3" />
                        <div className="text-900 text-3xl font-medium mb-3">Bienvenido</div>
                        <span className="text-600 font-medium line-height-3">Inicia sesion con tu cuenta</span>
                    </div>

                    <form className='p-fluid' onSubmit={handleSubmit(onSubmit)}>
                        <div className="field">
                            <label htmlFor="correo" className="block text-900 font-medium">Usuario:</label>
                            <InputText
                                id="correo"
                                placeholder='Tu usuario'
                                {...register("email", { required: "El usuario  es requerido" })}
                                className={classNames({ 'p-invalid': errors.email?.message })}
                            />
                            {errors?.email ? <small className="p-error">{errors.email?.message}</small> : null}
                        </div>

                        <div className="field">
                            <label htmlFor="contraseña" className="block text-900 font-medium ">Contraseña:</label>
                            <InputText
                                id="contraseña"
                                type="password"
                                placeholder="Tu contraseña"
                                {...register("password", { required: "La contraseña  es requerida" })}
                                className={classNames({ 'p-invalid': errors?.password?.message })}
                            />
                            {errors?.password ? <small className="p-error">{errors.password.message}</small> : null}
                        </div>

                        <div className="flex align-items-center justify-content-between mb-6">
                            <div className="flex align-items-center">
                                <Controller
                                    name="recordarUsuario"
                                    control={control}
                                    render={({ field: { value, onChange }, fieldState: { error } }) => (
                                        <>
                                            <Checkbox id="rememberme"
                                                checked={value}
                                                onChange={onChange}
                                                className="mr-2" />
                                            <label htmlFor="rememberme">Recordarme</label>
                                            {error ? <small className="p-error">{error.message}</small> : null}
                                        </>
                                    )}
                                />

                            </div>
                            <a className="font-medium no-underline ml-2 text-blue-500 text-right cursor-pointer">Olvidaste tu contraseña?</a>
                        </div>

                        <Button label="Login" icon="pi pi-auth" className="w-full" loading={isLoading} />
                    </form>
                </div>
            </div >
        </>
    )
}


export default Login