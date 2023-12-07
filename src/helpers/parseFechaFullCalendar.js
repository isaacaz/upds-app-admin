export const parseFechaFullCalendar = (fecha) => {
    return fecha.toISOString().split('T')[0]
}