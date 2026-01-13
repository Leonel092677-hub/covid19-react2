import InfoSection from "../componentes/InfoSection";

function Mortandad() {
  return (
    <main className="main-content">   
      <InfoSection title="Mortandad">
        <p>
          Esta sección presenta datos sobre la mortalidad asociada al COVID-19, con
          estadísticas y comparaciones que ayudan a comprender la magnitud del impacto.
        </p>

      </InfoSection>

      <section className="seccion-video">
        <h3>Datos de Mortandad</h3>
        <div className="contenedor-video">
          <video controls poster="/img/mortandad.png">
            <source src="/public/videos/mortandad.mp4" type="video/mp4" />
            Tu navegador no soporta video.
          </video>
        </div>
      </section>
    </main>
  );
}
export default Mortandad;