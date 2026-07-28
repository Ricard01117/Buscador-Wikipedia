import { useState } from "react";

import Encabezado from "../components/Encabezado";
import BarraBusqueda from "../components/BarraBusqueda";
import TarjetaResultado from "../components/TarjetaResultado";

import { buscarWikipedia } from "../services/wikipediaApi";


function Inicio(){

    const [resultados, setResultados] = useState([]);


    const buscar = async (texto)=>{

        if(texto.trim() === ""){

            setResultados([]);

            return;

        }


        const datos = await buscarWikipedia(texto);


        setResultados(datos);

    };


    return (

        <main>

            <Encabezado />

            <BarraBusqueda buscar={buscar} />


            <section>

                {
                    resultados.map((resultado)=>(

                        <TarjetaResultado

                            key={resultado.pageid}

                            resultado={resultado}

                        />

                    ))
                }

            </section>


        </main>

    );

}


export default Inicio;