const contenedor = document.getElementById("contenedorPeliculas");
const boton = document.getElementById("botonCargar");
const url = "https://ghibliapi.vercel.app/films";

function cargarPeliculas() {
    fetch(url)
        .then(res => res.json())
        .then(datos => {
            contenedor.innerHTML = "";

            datos.forEach(peli => {
                contenedor.innerHTML += `
                    <div class="card shadow-sm">
                        <img src="${peli.image}" class="card-img-top" alt="${peli.title}">
                        <div class="card-body">
                            <h5 class="card-title">${peli.title}</h5>
                            <p class="card-text">
                                <strong>Director:</strong> ${peli.director}<br>
                                <strong>Año:</strong> ${peli.release_date}
                            </p>
                            <p class="card-text">
                                Puntuación: <span class="nota">${peli.rt_score}/100</span>
                            </p>
                        </div>
                    </div>
                `;
            });
        })
        .catch(err => console.log("Error al cargar:", err));
}

boton.addEventListener("click", cargarPeliculas);

cargarPeliculas();