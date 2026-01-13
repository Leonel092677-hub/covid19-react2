import InfoSection from "../componentes/InfoSection";

function Home() {
  return (
    <main className="main-content">
      
      <InfoSection title="Introducción">
        <p>
          La pandemia de COVID-19 transformó radicalmente la salud pública, la economía,
          la educación y la interacción social. Este sitio busca informar y concienciar
          sobre estos efectos con información confiable y actualizada.
        </p>
       
      </InfoSection>

     
      <section className="seccion-video">
        <h3>Visión 360: Casos en Ecuador</h3>
        <div className="contenedor-video">
          <video controls poster="/img/noticia.png">
            <source src="/public/videos/Inicio.mp4" type="video/mp4" />
            Tu navegador no soporta video.
          </video>
        </div>
      </section>
    </main>
  );
}
export default Home;