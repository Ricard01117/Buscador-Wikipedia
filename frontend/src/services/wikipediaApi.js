const API_URL = "https://es.wikipedia.org/w/api.php";


export async function buscarWikipedia(texto){

    const respuesta = await fetch(
        `${API_URL}?action=query&list=search&srsearch=${texto}&format=json&origin=*`
    );


    const datos = await respuesta.json();


    return datos.query.search;

}