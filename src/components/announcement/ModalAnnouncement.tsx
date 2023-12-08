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

import { useDropzone } from "react-dropzone";

const thumbsContainer = {
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  marginTop: 16,
};

const thumb = {
  display: "inline-flex",
  borderRadius: 2,
  border: "1px solid #eaeaea",
  marginBottom: 8,
  marginRight: 8,
  width: 100,
  height: 100,
  padding: 4,
  boxSizing: "border-box",
};

const thumbInner = {
  display: "flex",
  minWidth: 0,
  overflow: "hidden",
};

const img = {
  display: "block",
  width: "auto",
  height: "100%",
};

interface Props {
  id: string | undefined;
  hideDialog: () => void;
}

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
        category: "",
      }
    : {};
  const {
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<IAnnouncement>({
    mode: "onChange",
    defaultValues,
  });

  const [files, setFiles] = useState([]);
  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "image/*": [],
    },
    onDrop: (acceptedFiles) => {
      setFiles(
        acceptedFiles.map((file) =>
          Object.assign(file, {
            preview: URL.createObjectURL(file),
          })
        )
      );
    },
  });

  const thumbs = files.map((file) => (
    <div
      style={thumb}
      key={file.name}
    >
      <div style={thumbInner}>
        <img
          src={file.preview}
          style={img}
          // Revoke data uri after image is loaded
          onLoad={() => {
            URL.revokeObjectURL(file.preview);
          }}
        />
      </div>
    </div>
  ));

  useEffect(() => {
    // Make sure to revoke the data uris to avoid memory leaks, will run on unmount
    return () => files.forEach((file) => URL.revokeObjectURL(file.preview));
  }, []);

  const onSubmit = async (data: IAnnouncement) => {
    const file = uploadRef.current?.getFiles();

    console.log(data);
    return;

    if (id) {
      await announcementUpdateMutation.mutateAsync({ data, file });
      // hideDialog();
    } else {
      await announcementCreateMutation.mutateAsync({ data, file });
      //  hideDialog();
    }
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
        className="p-fluid flex-col space-y-9"
      >
        <div className="flex justify-content-center"></div>

        <span className="p-float-label my-5">
          <Controller
            name="description"
            control={control}
            rules={{ required: "La descripción es requerida" }}
            render={({ field, fieldState: { error } }) => (
              <>
                <InputText
                  {...field}
                  value={field.value || ""}
                  autoFocus
                  className={classNames({
                    "border-red-500": errors.description?.message,
                  })}
                />
                <label htmlFor="description">Descripción</label>
                {error ? (
                  <small className="text-red-500">{error.message}</small>
                ) : null}
              </>
            )}
          />
        </span>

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
                <label> Fechas Inicio</label>
              </span>

              {error && <small className="text-red-500">{error.message}</small>}
            </>
          )}
        />

        <Controller
          name="category"
          control={control}
          rules={{ required: "La fecha de fin es requerida" }}
          render={({ field, fieldState: { error } }) => (
            <>
              <span className="p-float-label">
                <Dropdown
                  {...field}
                  options={categoriesAnnouncements}
                  placeholder="Seleccionar Condominios"
                />

                <label>Categoria</label>
              </span>

              {error && <small className="text-red-500">{error.message}</small>}
            </>
          )}
        />

        <Controller
          name="state"
          control={control}
          render={({ field }) => (
            <div className="flex justify-start gap-2">
              <div className="">
                <label htmlFor="state">Estado</label>
              </div>
              <div className="">
                <InputSwitch
                  checked={field.value}
                  onChange={field.onChange}
                />
              </div>
            </div>
          )}
        />

        {/*  <span className="p-float-label my-5">
          <Controller
            name="urlimg"
            control={control}
            render={({ field }) => (
              <>
                {field.value && (
                  <div className="card flex justify-center my-4">
                    <Image
                      {...field}
                      src={field.value}
                      zoomSrc={field.value}
                      alt="Image"
                      className="shadow-2 border-round"
                      preview
                    />
                  </div>
                )}
              </>
            )}
          />
        </span> */}

        <section className="container">
          <div {...getRootProps({ className: "dropzone" })}>
            <input {...getInputProps()} />
            <p>Arrasta los archivos aqui, o haz click para seleccionar</p>
          </div>
          {/*       <aside style={thumbsContainer}>{thumbs}</aside> */}
        </section>

        {/*< FileUpload
          accept="image/*"
          maxFileSize={1000000}
          emptyTemplate={
            <p className="m-0">Arrastra aquí para subir una foto.</p>
          }
          ref={uploadRef}
          chooseLabel="Subir Imagen"
          cancelLabel="Cancelar"
        /> */}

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

  // Resto de tu componente...

  return (
    <div style={{ maxWidth: 500, width: "95%", marginInline: "auto" }}>
      {renderForm()}
    </div>
  );
};

export default ModalAnnouncement;
