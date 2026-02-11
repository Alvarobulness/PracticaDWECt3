function cargarResumen(archivo, botonPulsado) {

    var xhr = new XMLHttpRequest();

    xhr.onreadystatechange = function () {

        // Comprobamos que la petición ha terminado correctamente
        if (this.readyState == 4 && this.status == 200) {

            // Buscamos el div donde vamos a mostrar el resumen
            var contenedor = botonPulsado.nextElementSibling;

            // Mostramos el resumen
            contenedor.innerHTML = "<p><strong>Resumen:</strong></p>" + this.responseText;

            // Añadimos el campo de texto y el botón comentar
            contenedor.innerHTML += 
                "<input type='text' class='comentarioTexto' placeholder='Escribe un comentario'>" +
                "<button class='botonComentar'>Comentar</button>" +
                "<div class='zonaComentarios'></div>";

            // Buscamos el botón que acabamos de crear
            var botonComentar = contenedor.querySelector(".botonComentar");

            // Le añadimos el evento click
            botonComentar.addEventListener("click", function () {
                mostrarComentario(this);
            });
        }
    };

    xhr.open("GET", archivo, true);
    xhr.send();
}


function mostrarComentario(botonComentario) {

    // Buscamos el input que está justo antes del botón
    var texto = botonComentario.previousElementSibling.value;

    if (texto != "") {

        // Buscamos la zona donde mostrar los comentarios
        var zona = botonComentario.nextElementSibling;

        // Creamos un nuevo párrafo para el comentario
        var nuevoComentario = document.createElement("p");

       //Mostramos el COMENTARIO
        nuevoComentario.innerHTML = "<strong>Comentario:</strong> " + texto;

        zona.appendChild(nuevoComentario);

        // Limpiamos el campo de texto
        botonComentario.previousElementSibling.value = "";
    }
}
