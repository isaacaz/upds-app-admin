import { useEffect, useRef, useState } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { ProgressSpinner } from "primereact/progressspinner";
import { Controller, useForm } from "react-hook-form";
import { FileUpload } from "primereact/fileupload";
import { classNames } from "primereact/utils";
import { Image } from "primereact/image";
import { InputSwitch } from "primereact/inputswitch";
import { Calendar } from "primereact/calendar";
import { MultiSelect } from "primereact/multiselect";
import { addDays } from "date-fns";
import { useAnnouncements } from "../../hooks/useAnnouncements";
import { IAnnouncement } from "../../types/announcement/announcement";
import { categoriesAnnouncements } from "../../data/categoriesAnnouncements";
import { Dropdown } from "primereact/dropdown";
import { Swiper, SwiperSlide } from "swiper/react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { InputTextarea } from "primereact/inputtextarea";
import ReactQuill from "react-quill";
import { Tooltip } from "primereact/tooltip";
import { BiHelpCircle } from "react-icons/bi";

const modules = {
  toolbar: [
    [{ header: "1" }, { header: "2" }, { font: [] }],
    [{ size: [] }],
    ["bold", "italic", "underline", "strike", "blockquote"],
    [
      { list: "ordered" },
      { list: "bullet" },
      { indent: "-1" },
      { indent: "+1" },
    ],
    ["link", "image", "video"],
    ["clean"],
  ],
  clipboard: {
    // toggle to add extra line breaks when pasting HTML:
    matchVisual: false,
  },
};

const formats = [
  "header",
  "font",
  "size",
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "list",
  "bullet",
  "indent",
  "link",
  "image",
  "video",
];

interface Props {
  id: string | undefined;
  hideDialog: () => void;
}

type DropZoneFile = {
  path?: string;
  preview: string;
} & File;

const ModalAnnouncement = ({ id, hideDialog }: Props) => {
  const uploadRef = useRef<FileUpload | null>(null);

  const {
    announcementQuery,
    announcementCreateMutation,
    announcementUpdateMutation,
  } = useAnnouncements({
    id,
    params: {},
  });

  const defaultValues = !id
    ? {
        date: new Date(),
        priority: false,
        superpriority: false,
        category: "Actividades Academicas",
        title: "",
      }
    : {};
  const {
    handleSubmit,
    reset,
    control,
    register,
    watch,
    formState: { errors },
  } = useForm<IAnnouncement>({
    mode: "onChange",
    defaultValues,
  });

  const [files, setFiles] = useState<DropZoneFile[]>([]);

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "image/*": [],
    },

    onDropRejected: (rejectedFiles) => {
      rejectedFiles.map((file) =>
        toast.error(`El archivo: ${file.file.name} no es valido`)
      );
    },
    onDrop: (acceptedFiles) => {
      console.log(acceptedFiles);
      setFiles(
        //@ts-ignore
        acceptedFiles.map((file) =>
          Object.assign(file, {
            preview: URL.createObjectURL(file),
          })
        )
      );
    },
  });

  const thumbs = files.map((file, i) => {
    return (
      <>
        <SwiperSlide
          key={`${file.name}-${i}`}
          style={{
            width: "10rem",
          }}
        >
          <Image
            preview
            src={file.preview}
            alt={file.name}
            className="block  w-full h-[10rem] object-cover"
            // Revoke data uri after image is loaded
            onLoad={() => {
              //   URL.revokeObjectURL(file.preview);
            }}
          />
        </SwiperSlide>
      </>
    );
  });

  useEffect(() => {
    return () => files.forEach((file) => URL.revokeObjectURL(file.preview));
  }, []);

  const onSubmit = async (data: IAnnouncement) => {
    const file = uploadRef.current?.getFiles();

    if (id) {
      await announcementUpdateMutation.mutateAsync({ data, file });
      // hideDialog();
    } else {
      await announcementCreateMutation.mutateAsync({ data, file });
      //  hideDialog();
    }
  };

  const fetchImageAsFile = async () => {
    try {
      // Obtener la imagen como blob desde la URL
      const response = await fetch("/logo-dark.png");
      const blob = await response.blob();

      // Crear un objeto File a partir del blob
      const fileName = "logo-universidad-privada-domingo-savio.png"; // Puedes cambiar el nombre del archivo según tus necesidades
      const imageFile = new File([blob], fileName, { type: "image/png" });

      // Establecer el objeto File en el estado
      setFiles([
        Object.assign(imageFile, {
          preview: URL.createObjectURL(imageFile),
        }),
      ]);
    } catch (error) {
      console.error("Error al obtener la imagen:", error);
    }
  };

  useEffect(() => {
    fetchImageAsFile();
  }, []);
  useEffect(() => {
    if (announcementQuery.data) {
      reset(announcementQuery.data);
    }
  }, [announcementQuery.data]);

  const renderForm = () => {
    if (announcementQuery.isLoading)
      return (
        <ProgressSpinner
          style={{
            width: "50px",
            height: "50px",
            marginInline: "auto",
            display: "block",
          }}
          strokeWidth="8"
          animationDuration=".5s"
        />
      );
    if (announcementQuery.isError) return <p>Hubo un error :(</p>;

    return (
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-fluid flex-col space-y-8 mt-5"
      >
        <section className="flex flex-col">
          <div {...getRootProps({ className: "dropzone" })}>
            <input {...getInputProps()} />
            <p className="text-center">
              Arrasta los archivos aqui, o haz click para seleccionar
            </p>
          </div>
        </section>

        {!!files.length && (
          <Swiper
            spaceBetween={20}
            slidesPerView={"auto"}
            className="select-none cursor-grab"
            direction="horizontal"
          >
            {thumbs}
          </Swiper>
        )}

        <div>
          <Controller
            name="title"
            control={control}
            rules={{ required: "El titulo es requerido" }}
            render={({ field, fieldState: { error } }) => (
              <>
                <span className="p-float-label ">
                  <InputText
                    {...field}
                    autoFocus
                    maxLength={200}
                    className={classNames({
                      "border-red-500":
                        errors.title?.message || watch("title").length === 200,
                    })}
                  />
                  <label htmlFor="title">Titulo</label>
                </span>

                <label
                  className={classNames({
                    "text-gray-400": true,
                    "text-red-400": watch("title").length === 200,
                  })}
                >
                  {watch("title").length}/200
                </label>

                {error ? (
                  <small className="text-red-500">{error.message}</small>
                ) : null}
              </>
            )}
          />
        </div>

        <div className="!mb-10 !mt-2">
          <Controller
            name="description"
            control={control}
            rules={{ required: "La descripcion es requerido" }}
            render={({ field, fieldState: { error } }) => (
              <>
                <label className="p-form-label">Descripcion:</label>

                <ReactQuill
                  {...field}
                  theme="snow"
                  formats={formats}
                  modules={modules}
                  className={
                    "border-[0.5px] border-[#ced4da] dark:dark:border-[#0b213f]  " +
                    classNames({ "border-red-500": error })
                  }
                />
                {error ? (
                  <small className="p-error">{error.message}</small>
                ) : null}

                {/*  <span className="p-float-label ">
                  <InputTextarea
                    {...field}
                    rows={5}
                    className={classNames({
                      "border-red-500": errors.title?.message,
                    })}
                  />
                  <label htmlFor="title">Descripcion</label>
                </span>

                {error ? (
                  <small className="text-red-500">{error.message}</small>
                ) : null} */}
              </>
            )}
          />
        </div>

        <div>
          <div className="flex flex-col space-y-8 lg:flex-row lg:space-y-0 lg:justify-between lg:items-center">
            <div>
              <Controller
                name="category"
                control={control}
                rules={{ required: "Categoria requrerida" }}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <span className="p-float-label">
                      <Dropdown
                        {...field}
                        showOnFocus
                        onChange={(e) => field.onChange(e.value)}
                        options={categoriesAnnouncements}
                        placeholder="Selecciona una categoria"
                      />

                      <label>Categoria</label>
                    </span>

                    {error && (
                      <small className="text-red-500">{error.message}</small>
                    )}
                  </>
                )}
              />
            </div>

            <div>
              <Controller
                name="date"
                control={control}
                rules={{ required: "La fecha de inicio es requerida" }}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <span className="p-float-label">
                      <Calendar
                        {...field}
                        onChange={(e) => e.value && field.onChange(e.value)}
                        showTime
                        hourFormat="24"
                        dateFormat="dd/mm/yy"
                        minDate={new Date()}
                        hideOnDateTimeSelect
                        className={classNames({ "p-invalid": error })}
                      />
                      <label>Fecha Publicacion</label>
                    </span>

                    {error && (
                      <small className="text-red-500">{error.message}</small>
                    )}
                  </>
                )}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-between">
          <div className="">
            <label htmlFor="prioridad">Prioridad</label>

            <div className="flex gap-2 py-2">
              <Controller
                name="priority"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <InputSwitch
                      inputId={field.name}
                      checked={field.value}
                      inputRef={field.ref}
                      onChange={(e) => field.onChange(e.value)}
                    />

                    {error ? (
                      <small className="text-red-500">{error.message}</small>
                    ) : null}
                  </>
                )}
              />
            </div>
          </div>

          {watch("priority") && (
            <div>
              <div className="flex gap-2 items-center">
                <label htmlFor="prioridad">Super Prioridad</label>
                <Button
                  type="button"
                  icon={<BiHelpCircle size={20} />}
                  tooltip={`Cuando se selecciona la opción "Super Prioridad," este
                  comunicado se destacará en la aplicación móvil al aparecer en
                  una ventana emergente al ingresar a la aplicación. Ten en cuenta
                  que solo se mostrarán como máximo tres noticias con "Super
                  Prioridad" en la ventana emergente.`}
                  tooltipOptions={{
                    position: "top",
                  }}
                  rounded
                  text
                  className="p-0 h-fit w-fit"
                />
              </div>

              <div className="flex gap-2 py-2">
                <Controller
                  name="superpriority"
                  control={control}
                  render={({ field }) => (
                    <>
                      <InputSwitch
                        inputId={field.name}
                        checked={field.value}
                        inputRef={field.ref}
                        onChange={(e) => field.onChange(e.value)}
                      />
                    </>
                  )}
                />
              </div>
            </div>
          )}
        </div>

        <Button
          type="submit"
          label="Guardar"
          loading={
            announcementCreateMutation.isPending ||
            announcementUpdateMutation.isPending
          }
        />
      </form>
    );
  };

  return <div>{renderForm()}</div>;
};

export default ModalAnnouncement;
