function InfoSection({ title, children }) {
  return (
    <section className="introduccion">
      <h3>{title}</h3>
      <article>{children}</article>
    </section>
  );
}
export default InfoSection;
