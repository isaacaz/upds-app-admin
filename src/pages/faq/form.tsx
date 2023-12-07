
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { classNames } from 'primereact/utils';
import { Controller, useForm } from 'react-hook-form';
import { FaTrash } from 'react-icons/fa';
import ReactQuill from 'react-quill';
import { useFaq } from '../../hooks';
import toast from 'react-hot-toast';
import 'react-quill/dist/quill.snow.css';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

const modules = {
    toolbar: [
        [{ 'header': '1' }, { 'header': '2' }, { 'font': [] }],
        [{ size: [] }],
        ['bold', 'italic', 'underline', 'strike', 'blockquote'],
        [{ 'list': 'ordered' }, { 'list': 'bullet' },
        { 'indent': '-1' }, { 'indent': '+1' }],
        ['link', 'image', 'video'],
        ['clean']
    ],
    clipboard: {
        // toggle to add extra line breaks when pasting HTML:
        matchVisual: false,
    }
}

const formats = [
    'header', 'font', 'size',
    'bold', 'italic', 'underline', 'strike', 'blockquote',
    'list', 'bullet', 'indent',
    'link', 'image', 'video'
]


const categoriasFaq = [
    {
        label: "Admisión y Proceso de Inscripción"
    },
    {
        label: "Calendario Académico"
    },
    {
        label: "Internacionalización"
    },
    {
        label: "Matrícula y Finanzas"
    },
    {
        label: "Programas Académicos"
    },
    {
        label: "Preguntas Generales"
    },
    {
        label: "Recursos y Servicios"
    },
    {
        label: "Vida Estudiantil"
    },
]

const FaqForm = () => {
    const { id } = useParams()

    const { isLoading, createFaq, getFaq, updateFaq } = useFaq({
        firstFetch: false
    })


    const {
        control,
        handleSubmit,
        reset
    } = useForm({
        mode: "onChange"
    });

    const onSubmit = async (data) => {
        if (!id) {
            await toast.promise(createFaq(data), {
                loading: "Creando registro",
                success: 'Se ha creado correctamente!',
                error: "Hubo un error al crear :("
            })
        } else {
            await toast.promise(updateFaq(data), {
                loading: "Guardando registro",
                success: 'Se ha guardado correctamente!',
                error: "Hubo un error al guardar :("
            })
        }
    }

    useEffect(() => {
        (async () => {
            const data = await getFaq(id)
            console.log(data)
            reset(data)

        })()
    }, [])

    return (
        <div className='card'>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="p-fluid">

                <div className="field">
                    <Controller
                        name="titulo"
                        control={control}
                        rules={{ required: "El titulo es requerido" }}
                        render={({ field, fieldState: { error } }) => (
                            <>
                                <label htmlFor={field.name} className="p-d-block font-bold">Titulo:</label>

                                <InputText
                                    id={field.name}
                                    value={field.value ?? ""}
                                    autoFocus
                                    disabled={isLoading}
                                    onChange={(e) => field.onChange(e.target.value)}
                                    className={classNames({ 'p-invalid': error })}
                                />
                                {error ? <small className="p-error">{error.message}</small> : null}
                            </>
                        )}
                    />
                </div>


                <div className="field">
                    <Controller
                        name="categoria"
                        control={control}
                        rules={{ required: 'La categoria es requerida' }}
                        render={({ field, fieldState: { error } }) => (
                            <>
                                <label htmlFor={field.name} className="p-d-block font-bold">Categoria:</label>
                                <Dropdown
                                    {...field}
                                    id={field.name}
                                    disabled={isLoading}
                                    showOnFocus
                                    options={categoriasFaq}
                                    optionValue='label'
                                    defaultValue={1}
                                    placeholder="Selecciona una categoria"
                                    className={classNames({ 'p-invalid': error, "flex-1": true })}
                                />
                                {error ? <small className="p-error">{error.message}</small> : null}

                            </>
                        )}
                    />
                </div>

                <div className="field">
                    <Controller
                        name="descripcion"
                        control={control}
                        rules={{ required: "La descripcion es requerida" }}
                        render={({ field, fieldState: { error } }) => (
                            <>
                                <label htmlFor={field.name} className="p-d-block font-bold">Descripcion:</label>

                                <ReactQuill
                                    {...field}
                                    readOnly={isLoading}
                                    theme="snow"
                                    formats={formats} modules={modules}

                                    c//lassName='border-[0.5px]'
                                    className={"border-[0.5px] border-[#ced4da] dark:dark:border-[#0b213f] " + classNames({ 'border-red-500': error, })}
                                />
                                {error ? <small className="p-error">{error.message}</small> : null}
                            </>
                        )}
                    />
                </div>


                <Button type='submit' severity='info' label={id ? "Actualizar" : "Crear"} icon={<FaTrash />} />


            </form>

        </div>
    )
}
export default FaqForm