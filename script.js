const listaUsuarios = document.getElementById("listaUsuarios");

const boton = document.getElementById("btnCargar");

async function cargarUsuarios(){

    listaUsuarios.innerHTML = "<li>Cargando usuarios...</li>";

    try{

        let respuesta = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        let usuarios = await respuesta.json();

        listaUsuarios.innerHTML = "";

        for(let usuario of usuarios){

            let li = document.createElement("li");

            li.innerHTML = `
                <strong>Nombre:</strong> ${usuario.name} <br>
                <strong>Email:</strong> ${usuario.email} <br>
                <strong>Ciudad:</strong> ${usuario.address.city}
            `;

            listaUsuarios.appendChild(li);
        }

    }
    catch(error){

        listaUsuarios.innerHTML = `
            <li>Error al cargar la API</li>
        `;

        console.log(error);
    }
}

boton.addEventListener("click", cargarUsuarios);