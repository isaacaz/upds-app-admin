import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { classNames } from "primereact/utils";
import { Calendar } from "primereact/calendar";
import { addHours, addMinutes, compareAsc, isSameDay } from "date-fns";
import { detailDate } from "../../helpers/detailDate";
import { useAcademicCalendar } from "../../hooks/useAcademicCalendar";
import { IAcademicCalendar } from "../../types/academic-calendar/academic-calendar";
import { ColorPicker } from "primereact/colorpicker";
import {
  typeEvents,
  typeEventsColors,
  typesCalendar,
} from "../../data/academicCalendar";
import { Dropdown } from "primereact/dropdown";
import { InputTextarea } from "primereact/inputtextarea";
import clsx from "clsx";
import { MultiSelect } from "primereact/multiselect";

interface Props {
  reservation?: IAcademicCalendar;
  hideDialog: () => void;
}

const ModalAcademicCalendar = ({ reservation, hideDialog }: Props) => {
  const { academicCalendarCreateMutation, academicCalendarUpdateMutation } =
    useAcademicCalendar({
      query: [],
      params: {
        typeCalendar: "Eventos",
      },
    });

  const defaultValues: Partial<IAcademicCalendar> =
    reservation?.id || reservation?.start
      ? {
          ...reservation,
          rangeDates: [
            reservation.start,
            isSameDay(reservation.start, reservation.end)
              ? null
              : reservation.end,
          ],
          description: reservation.description ? reservation.description : "",
        }
      : {
          start: new Date(),
          end: addHours(new Date(), 4),
          state: false,
          fullDay: false,
          rangeDates: [new Date(), new Date()],
          description: "",
        };

  const {
    handleSubmit,
    control,
    setValue,
    watch,
    getValues,
    formState: { errors },
  } = useForm<IAcademicCalendar>({
    mode: "onChange",
    defaultValues,
  });

  const onSubmit = async (data: IAcademicCalendar) => {
    delete data.rangeDates;

    if (reservation?.id) {
      await academicCalendarUpdateMutation.mutateAsync(data);
      hideDialog();
    } else {
      await academicCalendarCreateMutation.mutateAsync(data);
      hideDialog();
    }
  };

  const typeEventTemplate = (option: any) => {
    return (
      <div className="flex align-items-center justify-between">
        <div>{option.label}</div>

        <div
          style={{
            backgroundColor: option.color,
            width: 20,
            height: 20,
            borderRadius: "50%",
          }}
        ></div>
      </div>
    );
  };

  useEffect(() => {
    if (!typeEventsColors[getValues("title")])
      setValue("color", typeEventsColors[""]);
    else setValue("color", typeEventsColors[getValues("title")]);
  }, [watch("title")]);

  const renderForm = () => {
    return (
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-fluid flex-col space-y-9 mt-5"
      >
        <div className="">
          <Controller
            name="title"
            control={control}
            rules={{ required: "El titulo es requerido" }}
            render={({ field, fieldState: { error } }) => (
              <>
                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <span className="p-float-label ">
                      <Dropdown
                        {...field}
                        panelFooterTemplate={
                          <small className="p-3  font-bold">
                            Puede ingresar cualquier otro titulo Estas son solo
                            recomendaciones
                          </small>
                        }
                        showOnFocus
                        options={typeEvents}
                        editable
                        optionValue="label"
                        itemTemplate={typeEventTemplate}
                        placeholder="Algun Evento......."
                        className={classNames({
                          "p-invalid": error,
                          "flex-1": true,
                        })}
                      />

                      <label htmlFor="title">Titulo</label>
                    </span>

                    {error ? (
                      <small className="p-error">{error.message}</small>
                    ) : null}
                  </div>

                  <div
                    className="w-10 h-10 rounded-lg"
                    style={{
                      backgroundColor: "#" + watch("color"),
                    }}
                  ></div>
                </div>
              </>
            )}
          />
        </div>

        <div>
          <Controller
            name="description"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <>
                <span className="p-float-label ">
                  <InputTextarea
                    {...field}
                    rows={3}
                    autoResize
                    className={clsx([
                      "max-h-56",
                      {
                        "border-red-500": error,
                      },
                    ])}
                  />
                  <label htmlFor="title">Descripcion</label>
                </span>
                {error ? (
                  <small className="text-red-500">{error.message}</small>
                ) : null}
              </>
            )}
          />
        </div>

        {/*    <div className="flex flex-col sm:flex-row  sm:justify-between gap-5 sm:gap-2 ">
          <div>
            <Controller
              name="start"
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
                      hideOnDateTimeSelect
                      className={classNames({ "p-invalid": error })}
                    />
                    <label> Fechas Inicio</label>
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
              name="end"
              control={control}
              rules={{ required: "La fecha de fin es requerida" }}
              render={({ field, fieldState: { error } }) => (
                <>
                  <span className="p-float-label">
                    <Calendar
                      {...field}
                      onChange={(e) => e.value && field.onChange(e.value)}
                      showTime
                      hourFormat="24"
                      dateFormat="dd/mm/yy"
                      hideOnDateTimeSelect
                      className={classNames({ "p-invalid": error })}
                    />

                    <label> Fecha Fin</label>
                  </span>
                  {error && (
                    <small className="text-red-500">{error.message}</small>
                  )}
                </>
              )}
            />
          </div>
        </div> */}

        <div>
          <Controller
            name="rangeDates"
            control={control}
            rules={{ required: "La duracion del evento es requerido" }}
            render={({ field, fieldState: { error } }) => (
              <>
                <span className="p-float-label">
                  <Calendar
                    {...field}
                    selectionMode="range"
                    dateFormat="dd/mm/yy"
                    readOnlyInput
                  />

                  <label htmlFor="H">Fecha</label>
                </span>

                {error ? (
                  <small className="p-error">{error.message}</small>
                ) : null}
              </>
            )}
          />
        </div>

        <div>
          <Controller
            name="typeCalendar"
            control={control}
            rules={{ required: "La descripcion es requerido" }}
            render={({ field, fieldState: { error } }) => (
              <>
                <span className="p-float-label ">
                  <MultiSelect
                    {...field}
                    display="chip"
                    options={typesCalendar}
                  />
                  <label htmlFor="title">Tipo de Calendario</label>
                </span>
                {error ? (
                  <small className="text-red-500">{error.message}</small>
                ) : null}
              </>
            )}
          />
        </div>

        {/*   {reservationCreateMutation.isError ||
          reservationUpdateMutation.isError ? (
          <div className="mt-5">
            <p className="text-red-500">
              {reservationCreateMutation.error?.message ||
                reservationUpdateMutation.error?.message}
            </p>
          </div>
        ) : null}
 */}
        <Button
          type="submit"
          className="mt-5"
          disabled={academicCalendarCreateMutation.isPending}
          label="Registrar"
        />
      </form>
    );
  };

  useEffect(() => {
    setValue("fullDay", !isSameDay(getValues("start"), getValues("end")));
  }, [watch("start"), watch("end")]);

  useEffect(() => {
    setValue("startDetail", detailDate(getValues("start")));

    if (compareAsc(getValues("start"), getValues("end")) == 1) {
      // * FECHA DE INICIO MAYOR A FECHA DE FIN
      setValue("end", addHours(getValues("start"), 4));
    }

    //   setMinDates({ ...minDates, end: getValues("start") });
  }, [watch("start")]);

  useEffect(() => {
    setValue("endDetail", detailDate(getValues("end")));
  }, [watch("end")]);

  useEffect(() => {
    if (getValues("state")) {
      // setValue("color", statusColorIcon[getValues("state")].color);
    }
  }, [watch("state")]);

  return <div>{renderForm()}</div>;
};

export default ModalAcademicCalendar;
