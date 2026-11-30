document.addEventListener('DOMContentLoaded', () => {
    const mesAnioLabel = document.getElementById('mesAnioLabel');
    const prevBtn = document.getElementById('prevPeriod');
    const todayBtn = document.getElementById('todayBtn');
    const nextBtn = document.getElementById('nextPeriod');
    const menuToggle = document.getElementById('menuToggle');
    const sidebarNav = document.getElementById('sidebarNav');
    const dayHeaders = document.querySelectorAll('.schedule-grid thead th:not(.time-col-header)');
    const scheduleRows = document.querySelectorAll('#scheduleBody tr');

    const diasCortos = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
    const meses = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    // Fecha de referencia que cambia al navegar con < y >
    let fechaReferencia = new Date();

    // Obtener el lunes de la semana correspondiente a una fecha
    function obtenerLunesDeSemana(fecha) {
        const copia = new Date(fecha);
        const diaSemana = copia.getDay(); // 0 = Dom, 1 = Lun ... 6 = Sáb
        const diferencia = diaSemana === 0 ? -6 : 1 - diaSemana;
        copia.setDate(copia.getDate() + diferencia);
        copia.setHours(0, 0, 0, 0);
        return copia;
    }

    // Formatear la hora actual de la computadora (ej: 12:25 am)
    function formatearHoraActual(fecha) {
        let horas = fecha.getHours();
        const minutos = String(fecha.getMinutes()).padStart(2, '0');
        const periodo = horas >= 12 ? 'pm' : 'am';
        horas = horas % 12 || 12;
        return `${horas}:${minutos} ${periodo}`;
    }

    // Actualizar la píldora "Mes / Año", encabezados de días y celda actual
    function renderizarCalendario() {
        const ahora = new Date();
        const lunesSemana = obtenerLunesDeSemana(fechaReferencia);

        const diaRef = fechaReferencia.getDate();
        const mesRef = meses[fechaReferencia.getMonth()];
        const anioRef = fechaReferencia.getFullYear();
        const horaActualTexto = formatearHoraActual(ahora);

        // Mostrar Día, Mes / Año y Hora de la computadora en la etiqueta principal
        mesAnioLabel.textContent = `${diaRef} de ${mesRef} / ${anioRef} · ${horaActualTexto}`;

        // Actualizar encabezados Lun..Dom con el número del día de esa semana
        dayHeaders.forEach((th, index) => {
            const fechaColumna = new Date(lunesSemana);
            fechaColumna.setDate(lunesSemana.getDate() + index);

            const esHoy =
                fechaColumna.getDate() === ahora.getDate() &&
                fechaColumna.getMonth() === ahora.getMonth() &&
                fechaColumna.getFullYear() === ahora.getFullYear();

            th.textContent = `${diasCortos[index]} ${fechaColumna.getDate()}`;
            th.classList.toggle('today-col', esHoy);
        });

        // Resaltar la fila de la hora actual y la celda de "Hoy + Hora actual"
        const horaActual24 = ahora.getHours(); // 8 a 17 corresponden a 8:00 am - 5:00 pm
        const diaSemanaHoy = ahora.getDay() === 0 ? 6 : ahora.getDay() - 1; // 0 = Lun ... 6 = Dom
        const esSemanaActual =
            obtenerLunesDeSemana(ahora).getTime() === lunesSemana.getTime();

        scheduleRows.forEach((tr, rowIndex) => {
            const horaFila = 8 + rowIndex; // La primera fila es 8:00 am (8)
            const celdas = tr.querySelectorAll('td');

            celdas.forEach((td, colIndex) => {
                const esCeldaActual =
                    esSemanaActual &&
                    colIndex === diaSemanaHoy &&
                    horaFila === horaActual24;

                td.classList.toggle('current-slot', esCeldaActual);
            });
        });
    }

    // Navegación entre semanas (<, Hoy, >)
    prevBtn.addEventListener('click', () => {
        fechaReferencia.setDate(fechaReferencia.getDate() - 7);
        renderizarCalendario();
    });

    nextBtn.addEventListener('click', () => {
        fechaReferencia.setDate(fechaReferencia.getDate() + 7);
        renderizarCalendario();
    });

    todayBtn.addEventListener('click', () => {
        fechaReferencia = new Date();
        renderizarCalendario();
    });

    // Botón Menu para mostrar/ocultar el panel lateral
    if (menuToggle && sidebarNav) {
        menuToggle.addEventListener('click', () => {
            const oculto = sidebarNav.classList.toggle('is-hidden');
            menuToggle.setAttribute('aria-expanded', String(!oculto));
        });
    }

    // Renderizar al cargar y actualizar el reloj cada minuto
    renderizarCalendario();
    setInterval(renderizarCalendario, 60000);
});