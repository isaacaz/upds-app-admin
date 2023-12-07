import React, { useState, useEffect } from 'react'
import { Image } from 'primereact/image';
import noticiaService from '../services/noticiaService';
import { useForm, Controller } from 'react-hook-form';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { InputSwitch } from 'primereact/inputswitch';
import { Calendar } from 'primereact/calendar';
import { enviarNotificacion } from '../services/cloudMessaging';
import { notificacionService } from '../services';
import { Dropdown } from 'primereact/dropdown';
import { logoBase64 } from '../helpers/logoBase64';


const FormularioRegistro = ({ _mostrar, _cerrar, _noticia, _retorno }) => {
    const [show, setShow] = useState(false);
    const [btnregistrar, setBtnregistrar] = useState(false);
    const [btnactualizar, setBtnactualizar] = useState(false);

    const [imagenURL, setImagenURL] = useState('');
    const [noticiaID, setNoticiaID] = useState(logoBase64);
    const [noticiaLIKE, setNoticiaLIKE] = useState(0);

    const [isLoadingForm, setIsLoadingForm] = useState(false)

    const categorias = [
        { name: 'Actividades Academicas', code: 'Actividades Academicas' },
        { name: 'Actividades UPDS', code: 'Actividades UPDS' },
        { name: 'Extensión', code: 'Extensión' },
        { name: 'Postgrado', code: 'Postgrado' },
        { name: 'Responsabilidad Social', code: 'Responsabilidad Social' },
        { name: 'Socialero UPDS', code: 'Socialero UPDS' },
        { name: 'UPDS informa', code: 'UPDS Informa' }
    ];

    const { register, handleSubmit, watch, formState: { errors }, setValue, getValues, control } = useForm({
        mode: "onChange",
        defaultValues: {
            prioridad: false,
            categoria: "Actividades Academicas",
            fecha: new Date(),
            superprioridad: false
        }
    });

    const tituloValue = watch('titulo', '');

    const onSubmit = async (data) => {
        setIsLoadingForm(true)
        data.imagen = imagenURL;

        const id = await noticiaService.setData(data);

        data.id = id;
        data.like = 0;

        await enviarNotificacion({
            title: data.titulo,
            body: data.texto,
            to: "comunicados|" + id,
        })

        let obj = {
            mensaje: data.texto,
            titulo: data.titulo,
            fecha: data.fecha,
            tipo: "eventos",
            to: "comunicados|" + id,
        }


        const res = await notificacionService.setData(obj);

        retornar(data);
        setIsLoadingForm(false)
        _cerrar();
    }
    const retornar = (obj) => {
        _retorno(obj);
    }
    function CargarIMG(e) {
        const file = e.target.files[0];

        if (file) {
            const fileSizeInKB = file.size / 1024;

            if (fileSizeInKB <= 250) {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => {
                    setImagenURL(reader.result.toString());
                };

                return;
            } else {
                alert('El tamaño de la imagen es mayor de 250 KB. Por favor, elige una imagen más pequeña.');
                // Puedes restablecer el valor del input para que el usuario seleccione otra imagen
                e.target.value = null;
            }
        }
        setImagenURL(logoBase64);
    }

    useEffect(() => {

        setValue('titulo', _noticia.titulo);
        setValue('pie', _noticia.pie);
        setValue('texto', _noticia.texto);
        setValue('prioridad', _noticia.prioridad || false);
        setValue('superprioridad', _noticia.superprioridad || false);
        setValue('fecha', _noticia.fecha ? new Date(_noticia.fecha) : new Date());
        setValue('categoria', _noticia.categoria || "Actividades Academicas");
        setValue('url', _noticia.url);
        setNoticiaLIKE(_noticia.like);
        setImagenURL(_noticia.imagen);

        setNoticiaID(_noticia.id);


        if (noticiaID.length > 0) {
            setBtnregistrar(false);
            setBtnactualizar(true);
        } else {
            setBtnregistrar(true);
            setBtnactualizar(false);
        }
    }, [_noticia, noticiaID]);

    const Actualizar = async () => {
        const noti = {
            titulo: getValues('titulo'),
            pie: getValues('pie'),
            texto: getValues('texto'),
            prioridad: getValues('prioridad'),
            superprioridad: getValues('superprioridad'),
            fecha: getValues('fecha'),
            categoria: getValues('categoria'),
            url: getValues('url'),
            imagen: imagenURL,
            like: noticiaLIKE
        }

        _retorno(noti);
        _cerrar();

        await noticiaService.updateData(noticiaID, noti);
    }
    if (!_mostrar) return null;

    const footer = () => {
        return <>
            {btnregistrar ?
                <Button type='submit' form='form' severity='success' disabled={isLoadingForm} loadingIcon>Crear</Button>
                :
                null
            }
            {btnactualizar ?
                <Button onClick={() => Actualizar()} severity='success' disabled={isLoadingForm} loadingIcon>Actualizar</Button>
                :
                null
            }

            <Button onClick={() => _cerrar()} severity='danger' disabled={isLoadingForm} loadingIcon>Cancelar</Button>
        </>
    }


    return <>

        <Dialog visible={_mostrar} onHide={_cerrar} header="Nueva Notica" style={{ width: "550px" }} footer={footer} modal>
            <form onSubmit={handleSubmit(onSubmit)} id='form'>
                <div className="space-y-6 px-6 pb-4 sm:pb-6 lg:px-8 xl:pb-8">
                    <div>
                        <div className="mb-2 block">
                            <label htmlFor="titulo">Titulo</label>
                        </div>

                        <InputText className='w-full' id="titulo" {...register('titulo')} maxLength="200" required />
                        <small className='text-gray-400'>{tituloValue.length}/200</small>
                    </div>

                    <div >
                        <div className="mb-2 block">
                            <label htmlFor="imagen" >
                                Imagen
                                <small className='font-light'> Max. 250 Kb.</small></label>
                        </div>
                        <input type='file' id='imagen' className='hidden' accept='image/*' onChange={(e) => CargarIMG(e)} />

                        <div className='flex justify-between'>
                            <label className='flex justify-center items-center' htmlFor="imagen">
                                <svg className='w-36' fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"></path>
                                </svg>
                            </label>


                            {imagenURL != logoBase64 && <Image src={imagenURL} alt="Imagen" width="150px" height='150px' preview />}


                        </div>
                    </div>

                    {/*              <div>
                        <div className="mb-2 block">
                            <label htmlFor="pie">Pie de imagen</label>
                        </div>
                        <InputText className='w-full' id="pie" required={true} {...register("pie")} maxLength={200} />
                        <small className='text-gray-400'>{watch('pie').length || "0"}/200 caracteres</small>
                    </div> */}

                    <div>
                        <div className="mb-2 block">
                            <label htmlFor="texto">Texto</label>
                        </div>
                        <InputTextarea required rows={5} className='w-full' id='texto' placeholder='texto largo de la noticia' {...register("texto")} />
                    </div>

                    <div className='flex justify-between '>
                        <div>
                            <div className="mb-2 block ">
                                <label htmlFor="prioridad">Prioridad</label>
                            </div>
                            <div className="flex gap-2 py-2">
                                <Controller
                                    name="prioridad"
                                    control={control}
                                    render={({ field }) => (
                                        <>
                                            <InputSwitch inputId={field.name} checked={field.value} inputRef={field.ref} onChange={(e) => field.onChange(e.value)} />
                                        </>
                                    )}
                                />
                            </div>
                        </div>

                        <div>
                            <div className="mb-2 block ">
                                <label htmlFor="fecha">Fecha de Publicacion</label>
                            </div>
                            <Controller
                                name="fecha"
                                control={control}
                                rules={{ required: 'Fecha es requerida.' }}
                                render={({ field, fieldState }) => (
                                    <>
                                        <Calendar

                                            required inputId={field.name} value={field.value} onChange={field.onChange} dateFormat="dd/mm/yy" />
                                    </>
                                )}
                            />
                            {/*    <div className="flex gap-2">
                                <InputText className='w-full' id="fecha" type="date" required={true} {...register("fecha")} />
                            </div> */}
                        </div>
                    </div>

                    {
                        watch("prioridad") && <div>
                            <div className="block ">
                                <label htmlFor="prioridad">Super Prioridad</label>
                            </div>
                            <small className='text-xs text-yellow-600'>
                                Cuando se selecciona la opción "Super Prioridad," este comunicado se destacará en la aplicación móvil al aparecer en una ventana emergente al ingresar a la aplicación.
                                Ten en cuenta que solo se mostrarán como máximo tres noticias con "Super Prioridad" en la ventana emergente.
                            </small>
                            <div className="flex gap-2 py-2">
                                <Controller
                                    name="superprioridad"
                                    control={control}
                                    render={({ field }) => (
                                        <>
                                            <InputSwitch inputId={field.name} checked={field.value} inputRef={field.ref} onChange={(e) => field.onChange(e.value)} />
                                        </>
                                    )}
                                />
                            </div>
                        </div>
                    }

                    <div>
                        <div className="mb-2 block ">
                            <label htmlFor="categoria">Categoria</label>
                        </div>

                        <Controller
                            name="categoria"
                            control={control}
                            rules={{ required: 'Categoria requrerida' }}
                            render={({ field, fieldState }) => (
                                <Dropdown
                                    id={field.name}
                                    value={field.value}
                                    className='w-full'
                                    optionLabel="name"
                                    optionValue='code'
                                    showClear
                                    filter
                                    placeholder="Selecciona una categoria"
                                    options={categorias}
                                    focusInputRef={field.ref}
                                    onChange={(e) => field.onChange(e.value)}
                                />
                            )}
                        />
                        {/*       <div className="flex gap-2">
                            <select id="categoria" className='w-full' required={true} {...register("categoria")}>
                                <option value="Actividades Academicas">Actividades Academicas</option>
                                <option value="Actividades UPDS">Actividades UPDS</option>
                                <option value="Extensión">Extensión</option>
                                <option value="Postgrado">Postgrado</option>
                                <option value="Responsabilidad Social">Responsabilidad Social</option>
                                <option value="Socialero UPDS">Socialero UPDS</option>
                                <option value="UPDS informa">UPDS informa</option>
                            </select>
                        </div> */}
                    </div>

                    <div>
                        <div className="mb-2 block">
                            <label htmlFor="url">URL más información</label>
                        </div>
                        <InputText className='w-full' id="url" placeholder='formato http://www.ejemplo.com' required={true} {...register("url", {
                            pattern: {
                                value: /(http|https)?:\/\/(\S+)/,
                                message: "Ingrese una url valida"
                            }
                        })} />
                        {errors.url && <span className='text-red-500'>{errors.url.message}</span>}
                    </div>
                </div>
            </form>
        </Dialog>
    </>
}
export default FormularioRegistro