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
import ReactQuill from "react-quill";
import { BiHelpCircle, BiTrash } from "react-icons/bi";
import { extractPlainText } from "../../helpers/extractPlainText";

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
  const {
    announcementQuery,
    announcementCreateMutation,
    announcementUpdateMutation,
    deleteImageMutation,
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
        moreInfoUrl: "",
      }
    : {};
  const {
    handleSubmit,
    reset,
    control,
    watch,
    formState: { errors },
  } = useForm<IAnnouncement>({
    mode: "onChange",
    defaultValues,
  });

  const title = watch("title");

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

  const fetchImageAsFile = async () => {
    try {
      const response = await fetch("/img/default-upds.png");
      const blob = await response.blob();

      const fileName = "default-upds.png";
      const imageFile = new File([blob], fileName, { type: "image/png" });

      console.log(imageFile);
      setFiles([
        Object.assign(imageFile, {
          preview: URL.createObjectURL(imageFile),
          path: fileName,
        }),
      ]);
    } catch (error) {
      console.error("Error al obtener la imagen:", error);
    }
  };

  /*  useEffect(() => {
    fetchImageAsFile();
  }, []); */

  useEffect(() => {
    return () => files.forEach((file) => URL.revokeObjectURL(file.preview));
  }, []);

  const removeFile = (name: string) => {
    const filterFiles = files.filter((file) => file.name != name);
    setFiles(filterFiles);
  };

  const thumbs = files.map((file, i) => {
    return (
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
          className="w-full"
          imageClassName="block  w-full h-[10rem] object-cover"
          // Revoke data uri after image is loaded
          onLoad={() => {
            //   URL.revokeObjectURL(file.preview);
          }}
        />
        <div className="absolute top-[-5px] right-[-5px] z-50">
          <Button
            type="button"
            onClick={() => removeFile(file.name)}
            icon={<BiTrash size={20} />}
            rounded
            severity="danger"
            className="p-1 h-fit w-fit"
          />
        </div>
      </SwiperSlide>
    );
  });

  const validateDescription = (value: string) => {
    return value !== "<p><br></p>" || "La descripción es requerida";
  };

  const onSubmit = async (data: IAnnouncement) => {
    // console.log(data);
    // return;
    if (id) {
      await announcementUpdateMutation.mutateAsync({ data, files });
    } else {
      await announcementCreateMutation.mutateAsync({ data, files });
      //  hideDialog();
    }
    hideDialog();
  };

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

        {!!files.length || !!announcementQuery.data?.images.length ? (
          <Swiper
            spaceBetween={20}
            slidesPerView={"auto"}
            className="select-none cursor-grab !overflow-visible !w-full"
            direction="horizontal"
          >
            {announcementQuery.data?.images.map((image, i) => (
              <SwiperSlide
                key={`${image.filename}-${i}`}
                style={{
                  width: "10rem",
                }}
              >
                <Image
                  preview
                  src={image.url}
                  alt={image.filename}
                  className="w-full"
                  imageClassName="block  w-full h-[10rem] object-cover"
                  // Revoke data uri after image is loaded
                  onLoad={() => {
                    //   URL.revokeObjectURL(file.preview);
                  }}
                />
                <div className="absolute top-[-5px] right-[-5px] z-50">
                  <Button
                    type="button"
                    onClick={() =>
                      deleteImageMutation.mutate({
                        data: announcementQuery.data,
                        image,
                      })
                    }
                    icon={<BiTrash size={20} />}
                    rounded
                    severity="danger"
                    className="p-1 h-fit w-fit"
                  />
                </div>
              </SwiperSlide>
            ))}
            {thumbs}
          </Swiper>
        ) : (
          <Image
            preview
            src={
              "data:image/png;base64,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"
            }
            alt={"Default Image"}
            className="w-[10rem]"
            imageClassName="block w-full  h-[10rem] object-cover"
            // Revoke data uri after image is loaded
            onLoad={() => {
              //   URL.revokeObjectURL(file.preview);
            }}
          />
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
                    value={field.value || ""}
                    autoFocus
                    maxLength={200}
                    className={classNames({
                      "border-red-500":
                        errors.title?.message || title?.length === 200,
                    })}
                  />
                  <label htmlFor="title">Titulo</label>
                </span>

                <label
                  className={classNames({
                    "text-gray-400": true,
                    "text-red-400": title?.length === 200,
                  })}
                >
                  {title?.length}/200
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
            rules={{
              required: "La descripcion es requerido",
              validate: validateDescription,
            }}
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

        <div>
          <Controller
            name="moreInfoUrl"
            control={control}
            rules={{
              pattern: {
                value: /(http|https)?:\/\/(\S+)/,
                message: "Ingrese una url valida",
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <>
                <span className="p-float-label ">
                  <InputText
                    {...field}
                    className={classNames({
                      "border-red-500": error,
                    })}
                  />
                  <label htmlFor="title">Url para mas informacion</label>
                </span>

                {error ? (
                  <small className="text-red-500">{error.message}</small>
                ) : null}
              </>
            )}
          />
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

  return (
    <div>
      <div className="">
        <div className="m-auto max-w-4xl">{renderForm()}</div>

        {/*      <div className="grid place-items-center max-w-[20%] w-full">
          <div className="bg-white shadow-xl border rounded-2xl overflow-hidden  w-full">
            {files.length ? (
              <Swiper className="select-none cursor-grab overflow-visible w-full">
                {files.map((x) => (
                  <SwiperSlide
                    style={{
                      width: "10rem",
                    }}
                  >
                    <Image
                      src={x.preview}
                      alt={"Default Image"}
                      imageClassName="block  w-full h-[10rem] object-cover"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <Image
                src={
                  "data:image/png;base64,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"
                }
                alt={"Default Image"}
                className="border"
                imageClassName=" w-[20rem] h-[15rem] object-cover"
                // Revoke data uri after image is loaded
                onLoad={() => {
                  //   URL.revokeObjectURL(file.preview);
                }}
              />
            )}
            <p>AWD</p>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default ModalAnnouncement;
