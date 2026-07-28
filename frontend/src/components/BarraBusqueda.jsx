function BarraBusqueda({buscar}){


    return (

        <section className="busqueda">


            <input

                type="text"

                placeholder="Buscar en Wikipedia..."

                onChange={(e)=>buscar(e.target.value)}

            />


            <button>

                Buscar

            </button>


        </section>

    );


}


export default BarraBusqueda;