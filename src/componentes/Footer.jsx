function Footer() {
  return (
    <footer className="pie">
      <div className="contenedor-pie">
        <div className="pie-navegacion">
          <h4>Secciones</h4>
          <nav>
            <a href="/">Inicio</a>
            <a href="/noticias">Noticias</a>
            <a href="/mortandad">Mortandad</a>
          </nav>
        </div>
        <div className="pie-propaganda">
          <h4>Publicidad</h4>
          <div className="propaganda">
            <img src="/img/propagandaFooter.png" alt="Publicidad relacionada al COVID-19" />
          </div>
        </div>
        <div className="pie-derechos">
          <h4>Información</h4>
          <p>&copy; {new Date().getFullYear()} Impacto del COVID-19</p>
          <p>Todos los derechos reservados</p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
