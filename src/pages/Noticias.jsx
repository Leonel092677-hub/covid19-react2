import InfoSection from "../componentes/InfoSection";

function Noticias() {
  return (
    <main className="main-content">
      <InfoSection title="Noticias">
        <p>
          Aquí encontrarás información actualizada sobre el impacto del COVID-19 en la
          sociedad, incluyendo reportes recientes y análisis de expertos.
        </p>
        
      </InfoSection>

      <section className="seccion-video">
        <h3>Reporte de Noticias</h3>
        <div className="contenedor-video">
          <video controls poster="/img/noticia.png">
            <source src="/public/videos/noticia.mp4" type="video/mp4" />
            Tu navegador no soporta video.
          </video>
        </div>
      </section>
    </main>
  );
}
export default Noticias;