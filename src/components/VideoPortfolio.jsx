import React, { useEffect, useRef, useState } from 'react';

// Videos live in /public/videos. Each item expects `<file>.mp4` and,
// optionally, a poster `<file>.jpg`. Missing files show a placeholder.
const VIDEO_BASE = '/videos/';

const services = [
  {
    num: '01',
    title: 'Pre producción',
    desc: 'Antes de grabar se define qué decir y cómo decirlo.',
    items: ['Estrategia y objetivo del video', 'Guión y gancho de los primeros segundos', 'Storyboard y lista de tomas', 'Calendario de grabación'],
  },
  {
    num: '02',
    title: 'Producción',
    desc: 'Grabación guiada para que el cliente se vea natural y seguro.',
    items: ['Dirección frente a cámara', 'Iluminación y audio limpio', 'Tomas de apoyo (b-roll)', 'Formatos vertical y horizontal'],
  },
  {
    num: '03',
    title: 'Post producción',
    desc: 'Edición con ritmo de redes, lista para publicar o pautar.',
    items: ['Edición, cortes y ritmo', 'Subtítulos y textos animados', 'Corrección de color y sonido', 'Versiones para anuncios'],
  },
];

const cases = [
  {
    id: 'legales',
    badge: 'Caso · Videos legales',
    title: 'Temas legales y tributarios explicados en videos cortos',
    desc: 'Reto: convertir contenido técnico en videos claros que generen confianza y consultas. Rol: guión, grabación y edición. Cliente: Legalis.',
    videos: [
      { file: 'legalis-formalidad', title: 'La formalidad legal, clave para el éxito de tu empresa' },
      { file: 'legalis-asamblea', title: '¿Cuándo se debe convocar una Asamblea Ordinaria?' },
      { file: 'legalis-sociedad', title: 'Lo que debe hacer quien inicia una Sociedad Mercantil' },
      { file: 'legalis-alquiler', title: '¿Alquilas espacios? Lo que debes saber' },
    ],
  },
  {
    id: 'arte-baile',
    badge: 'Caso · Arte y baile',
    title: 'Movimiento, fuerza y arte en cada toma',
    desc: 'Videos para un estudio de pole dance: cortes al ritmo de la música, ángulos que lucen cada figura y edición que transmite la energía de sus clases.',
    videos: [
      { file: 'pole-pareja', title: 'Figuras en pareja en el tubo' },
      { file: 'pole-comunidad', title: 'La comunidad del estudio' },
      { file: 'pole-calentamiento', title: 'Calentamiento y flexibilidad' },
      { file: 'pole-taller', title: 'Taller de pole dance' },
    ],
  },
];

const brands = [
  {
    name: 'ADS by Gaby',
    tag: 'Gaby Bravo · Paid Media',
    challenge: 'explicar publicidad digital de forma cercana y clara.',
    wide: true,
    videos: [
      { file: 'gaby-inversion', title: '¿Cuánto debo invertir en publicidad?' },
      { file: 'gaby-tradicional-digital', title: 'Publicidad tradicional vs. digital' },
      { file: 'gaby-campana', title: '¿Cuál es la campaña que más resultados da?' },
    ],
  },
  {
    name: 'Wilmer Ramírez',
    tag: 'Marca personal · Desarrollo web',
    challenge: 'mostrar su servicio de páginas web a emprendedores y comerciantes.',
    videos: [{ file: 'wilmer-emprendedor', title: '¿Eres emprendedor o comerciante?' }],
  },
  {
    name: 'Multitienda Repvar',
    tag: 'Tienda de artefactos electrodomésticos',
    challenge: 'impulsar la venta de televisores con un mensaje directo.',
    videos: [{ file: 'repvar-televisor', title: 'Ahorra tiempo y dinero: tu televisor en Repvar' }],
  },
];

const editSteps = [
  { title: 'Me envías tus clips', desc: 'Por WhatsApp o Google Drive, tal como salen de la cámara.' },
  { title: 'Yo edito', desc: 'Cortes, gancho inicial, subtítulos, música, color y textos animados.' },
  { title: 'Recibes tu video listo', desc: 'En formato para Reels, TikTok, historias o anuncios.' },
];

const editVideos = [
  { file: 'edicion-maquillaje', title: 'Maquillaje' },
  { file: 'edicion-spa', title: 'Spa' },
  { file: 'edicion-odontologos', title: 'Odontólogos' },
  { file: 'edicion-viajes', title: 'Agencias de viajes' },
];

// Plays only while on screen, pauses when scrolled away.
const VideoCard = ({ file, title, small = false }) => {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || failed || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play()?.catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [failed]);

  return (
    <div className="flex flex-col gap-3">
      {failed ? (
        <div className="w-full aspect-[9/16] rounded-[18px] bg-gradient-to-br from-pink-light to-pink flex items-center justify-center text-4xl">
          🎬
        </div>
      ) : (
        <video
          ref={ref}
          src={`${VIDEO_BASE}${file}.mp4`}
          poster={`${VIDEO_BASE}${file}.jpg`}
          controls
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={title}
          onError={() => setFailed(true)}
          className="w-full aspect-[9/16] object-cover bg-pink-light rounded-[18px] block"
        />
      )}
      <div className={`font-semibold leading-snug text-text ${small ? 'text-[0.85rem]' : 'text-[0.9rem]'}`}>{title}</div>
    </div>
  );
};

const Eyebrow = ({ children }) => (
  <div className="text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-wine-light mb-3">{children}</div>
);

const VideoPortfolio = () => (
  <section id="videos" className="py-24 px-[6vw] bg-cream">
    {/* Intro */}
    <div className="mb-14 max-w-3xl">
      <Eyebrow>Video para redes y anuncios · Anasor Oviedo × ADS by Gaby</Eyebrow>
      <h2 className="font-playfair text-clamp-title font-black text-wine-dark leading-tight mb-3">
        Videos que explican,<br />conectan y venden
      </h2>
      <div className="w-12 h-[3px] rounded-full bg-wine-light mb-5"></div>
      <p className="text-[0.95rem] leading-relaxed text-text-medium">
        Acompañamos a empresas nacionales e internacionales, así como a marcas personales, desde la idea hasta el video
        publicado: guión, grabación y edición pensados para redes sociales y anuncios.
      </p>
    </div>

    {/* Services */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
      {services.map((s) => (
        <div key={s.num} className="bg-white border border-wine/10 rounded-[20px] p-7 flex flex-col gap-3">
          <div className="font-playfair text-wine-light font-bold">{s.num}</div>
          <h3 className="font-playfair text-xl font-bold text-wine-dark">{s.title}</h3>
          <p className="text-[0.85rem] leading-relaxed text-text-medium">{s.desc}</p>
          <ul className="list-disc pl-5 text-[0.85rem] leading-loose text-text">
            {s.items.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      ))}
    </div>

    {/* Cases */}
    {cases.map((c) => (
      <div key={c.id} id={c.id} className="pt-16 mb-16 border-t border-wine/10">
        <div className="max-w-2xl mb-10">
          <Eyebrow>{c.badge}</Eyebrow>
          <h3 className="font-playfair text-2xl md:text-3xl font-bold text-wine-dark leading-tight mb-3">{c.title}</h3>
          <p className="text-[0.9rem] leading-relaxed text-text-medium">{c.desc}</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {c.videos.map((v) => <VideoCard key={v.file} {...v} />)}
        </div>
      </div>
    ))}

    {/* Personal brands */}
    <div className="pt-16 mb-16 border-t border-wine/10">
      <Eyebrow>Caso · Marcas personales y negocios</Eyebrow>
      <h3 className="font-playfair text-2xl md:text-3xl font-bold text-wine-dark leading-tight mb-10 max-w-2xl">
        Marcas y negocios con voz propia en cámara
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {brands.map((b) => (
          <article
            key={b.name}
            className={`bg-white border border-wine/10 rounded-[24px] p-7 flex flex-col gap-5 ${b.wide ? 'md:col-span-2' : ''}`}
          >
            <div className="flex flex-wrap justify-between items-baseline gap-2">
              <h4 className="font-playfair text-xl font-bold text-wine-dark">{b.name}</h4>
              <span className="text-[0.8rem] text-text-medium">{b.tag}</span>
            </div>
            <p className="text-[0.85rem] leading-relaxed text-text-medium">
              <strong className="text-text">Reto:</strong> {b.challenge}{' '}
              <strong className="text-text">Qué hice:</strong> guión, grabación y edición.
            </p>
            <div className={b.wide ? 'grid grid-cols-2 md:grid-cols-3 gap-5 w-full max-w-4xl mx-auto' : 'max-w-[300px]'}>
              {b.videos.map((v) => <VideoCard key={v.file} small {...v} />)}
            </div>
          </article>
        ))}
      </div>
    </div>

    {/* Editing-only service */}
    <div id="edicion" className="pt-16 border-t border-wine/10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="flex flex-col gap-4">
          <Eyebrow>Servicio de solo edición</Eyebrow>
          <h3 className="font-playfair text-3xl md:text-4xl font-black text-wine-dark leading-tight">
            Tú me envías el material en bruto y yo hago la magia.
          </h3>
          <p className="text-[0.95rem] leading-relaxed text-text-medium max-w-lg">
            Graba con tu celular en tu negocio y recibe videos editados, con ritmo, subtítulos y música, listos para
            publicar o pautar.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          {editSteps.map((s, i) => (
            <div key={s.title} className="bg-white border border-wine/10 rounded-[20px] px-7 py-6 flex gap-5 items-start">
              <div className="w-10 h-10 rounded-full bg-wine text-white font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </div>
              <div>
                <div className="font-semibold text-lg text-text mb-1">{s.title}</div>
                <div className="text-[0.85rem] leading-relaxed text-text-medium">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
        {editVideos.map((v) => <VideoCard key={v.file} {...v} />)}
      </div>
    </div>

    {/* CTA */}
    <div className="mt-20 bg-pink-light rounded-[28px] p-10 md:p-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
      <div>
        <h3 className="font-playfair text-3xl md:text-4xl font-black text-wine-dark leading-tight mb-3">
          ¿Tienes algo que contar? Hagámoslo video.
        </h3>
        <p className="text-[0.95rem] text-text-medium max-w-xl">
          Cuéntanos tu idea y te enviamos una propuesta con alcance, tiempos y precio. Producción y edición por Anasor
          Oviedo; estrategia y pauta por Gaby Bravo.
        </p>
      </div>
      <a
        href="#contacto"
        className="self-start md:self-center bg-wine text-white text-[0.85rem] font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:bg-wine-dark hover:-translate-y-px whitespace-nowrap"
      >
        Quiero mi video
      </a>
    </div>
  </section>
);

export default VideoPortfolio;
