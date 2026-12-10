function TarjetaCurso({ nombre, horas, gratis, temas }) {
  return (
    <article className="tarjeta">
      <h3>{nombre}</h3>
      <p>{horas} horas · {temas.length} temas</p>
      {gratis && <span className="badge ok">Gratis</span>}
    </article>
  );
}