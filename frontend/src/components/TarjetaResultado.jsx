function TarjetaResultado({resultado}){


    return (

        <article>


            <h2>
                {resultado.title}
            </h2>


            <p
            dangerouslySetInnerHTML={{
                __html:resultado.snippet
            }}
            />


            <a

            href={`https://es.wikipedia.org/wiki/${resultado.title}`}

            target="_blank"

            rel="noopener noreferrer"

            >

                Leer artículo →

            </a>


        </article>

    );


}


export default TarjetaResultado;