import React from 'react'
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { RadioButton } from 'primereact/radiobutton';

const DetalleNoticia = ({ _mostrar2, _cerrar2, _noticia2 }) => {
    if (!_mostrar2) return null;

    const footer = (
        <>
            <div className="flex justify-between w-full">
                <div>
                    <p>{_noticia2.like} Me gusta</p>
                </div>
                <div>
                    <p>{_noticia2.fecha} <small className='italic'>24:00 Hrs</small></p>
                </div>
            </div>
        </>
    )
    return <>
        {/* MODAL VER NOTICIA */}
        <Dialog visible={_mostrar2} onHide={_cerrar2} size="2xl" position="center" header={_noticia2.titulo} footer={footer}>
            <div className="space-y-6">
                <div className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                    <img src={_noticia2.imagen} width="200px" height="200px" alt="" />
                </div>
                <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                    {_noticia2.texto}
                </p>
            </div>
        </Dialog>

    </>
}
export default DetalleNoticia;