function TarjetaCurso() {
  const horas = 40;
  return (
    <article className="tarjeta">
      <h3>React desde cero</h3>
      <p>Duración: {horas} horas</p>
      <button onClick={() => alert('¡Inscrito!')}>
        Inscribirme
      </button>
    </article>
  );
}