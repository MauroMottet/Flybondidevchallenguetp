document.getElementById("searchBtn").addEventListener("click", () => {
    const budget = Number(document.getElementById("budget").value);

    fetch("dataset.json")
    .then(res => res.json())
    .then(data => {
        const opciones = buscarOpciones(data, budget);
        mostrarResultados(opciones);
    });
});

function buscarOpciones(vuelos, budget) {
    let resultados = [];

    vuelos.forEach(ida => {
        const vueltas = vuelos.filter(v =>
            v.origin === ida.destination &&
            v.destination === ida.origin &&
            new Date(v.date) > new Date(ida.date)
        );
        vueltas.forEach(vuelta => {
            const total = ida.price + vuelta.price;
            if (total <= budget) {
                resultados.push({
                    destino: ida.destination,
                    salida: ida.date,
                    regreso: vuelta.date,
                    total
                });
            }
        });
    });

    // ordenar por más barato
    return resultados.sort((a, b) => a.total - b.total);
}

function mostrarResultados(opciones) {
    const container = document.getElementById("results");
    container.innerHTML = "";

    if (opciones.length === 0) {
        container.innerHTML = "<p>No se encontraron opciones dentro de su presupuesto :(</p>";
        return;
    }

    opciones.forEach(opcion => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
        <img src="${opcion.imagenURL}" alt="Imagen de ${opcion.destino}">
        <h2>Destino: ${opcion.destino}</h2>
        <p>Salida: ${new Date(opcion.salida).toLocaleDateString()}</p>
        <p>Regreso: ${new Date(opcion.regreso).toLocaleDateString()}</p>
        <p>Total ida y vuelta: ${opcion.total.toFixed(2)}</p>
    `;
    container.appendChild(card);
    });
}
