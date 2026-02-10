function enviar() {

    var contenido = document.querySelector('#resultado');

    var v1 = document.querySelector('#num1').value;
    var v2 = document.querySelector('#num2').value;

    var url = "";

    if (document.querySelector('#opcion1').checked) {
        url = "http://127.0.0.1:5000/suma/" + v1 + "/" + v2;
    }
    else if (document.querySelector('#opcion2').checked) {
        url = "http://127.0.0.1:5000/resta/" + v1 + "/" + v2;
    }
    else if (document.querySelector('#opcion3').checked) {
        url = "http://127.0.0.1:5000/multiplicacion/" + v1 + "/" + v2;
    }
    else if (document.querySelector('#opcion4').checked) {
        url = "http://127.0.0.1:5000/division/" + v1 + "/" + v2;
    }
    else if (document.querySelector('#opcion5').checked) {
        url = "http://127.0.0.1:5000/potenciacion/" + v1 + "/" + v2;
    }
    else if (document.querySelector('#opcion6').checked) {
        url = "http://127.0.0.1:5000/seno/" + v1;
    }
    else if (document.querySelector('#opcion7').checked) {
        url = "http://127.0.0.1:5000/coseno/" + v1;
    }
    else {
        alert("Seleccione una opción");
        return;
    }

    fetch(url)
        .then(function (response) {
            if (response.ok) {
                return response.json();
            } else {
                throw "Error en la llamada";
            }
        })
        .then(function (data) {
            console.log(data);
            var cadena = "<h4>Resultado: " + data.Resultado +
                         "<br>Operación: " + data.Operacion + "</h4>";
            contenido.innerHTML = cadena;
        })
        .catch(function (error) {
            console.log(error);
            contenido.innerHTML = "Error al calcular";
        });
}
