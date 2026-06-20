let datosGlobales = [];

// Cargar datos una sola vez
fetch("datos.json")
    .then(res => res.json())
    .then(datos => {
        datosGlobales = datos;
    });

// Buscar colonia
function buscarColonia() {

    const texto = document.getElementById("busqueda")
        .value
        .toLowerCase();

    const resultados = datosGlobales.filter(item =>
        item.colonia.toLowerCase().includes(texto)
    );

    const divResultado =
        document.getElementById("resultado");

    if (resultados.length > 0) {

        divResultado.innerHTML = "";

        resultados.slice(0, 20).forEach(resultado => {

            divResultado.innerHTML += `
                <div class="tarjeta">
                    <h3>${resultado.colonia}</h3>

                    <p><b>Municipio:</b> ${resultado.municipio}</p>

                    <p><b>Departamento:</b> ${resultado.departamento}</p>

                    <p><b>Días:</b> ${resultado.dias}</p>

                    <p><b>Observación:</b> ${resultado.observacion}</p>
                </div>
            `;

        });

    } else {

        divResultado.innerHTML =
            "<p>No se encontró la colonia.</p>";

    }

}

// Sugerencias automáticas
document.getElementById("busqueda")
.addEventListener("input", function() {

    const texto = this.value.toLowerCase();

    const divSugerencias =
        document.getElementById("sugerencias");

    divSugerencias.innerHTML = "";

    if (texto.length < 2) return;

    const coincidencias = datosGlobales
        .filter(item =>
            item.colonia.toLowerCase().includes(texto)
        )
        .slice(0, 10);

    coincidencias.forEach(item => {

        const div = document.createElement("div");

        div.className = "sugerencia";

        div.textContent = item.colonia;

        div.onclick = () => {

            document.getElementById("busqueda").value =
                item.colonia;

            divSugerencias.innerHTML = "";

            buscarColonia();

        };

        divSugerencias.appendChild(div);

    });

});