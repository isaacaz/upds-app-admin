export const parseFechaFullCalendar = (fecha: Date) => {
    return fecha.toISOString().split('T')[0]
}