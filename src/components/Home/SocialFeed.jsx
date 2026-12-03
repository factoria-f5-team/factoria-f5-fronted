import { useState } from "react";
import instagramIcon from "../../assets/social-networks-logo/instagram-brands-solid-full.svg";
import post1 from "../../assets/instagram/post-1.jpg";
import post2 from "../../assets/instagram/post-2.jpg";
import post3 from "../../assets/instagram/post-3.jpg";
import post4 from "../../assets/instagram/post-4.jpg";
import post5 from "../../assets/instagram/post-5.jpg";
import post6 from "../../assets/instagram/post-6.jpg";

// Las 6 últimas publicaciones reales de @factoria_f5 en Instagram
const instagramPosts = [
  {
    id: 1,
    title: "Reconocimiento al Voluntariado en la Comunidad de Madrid 2026",
    caption:
      "Nuestro programa de Voluntariado Corporativo ha recibido el Reconocimiento al Voluntariado en la Comunidad de Madrid 2026.",
    date: "2 dic 2026",
    image: post1,
    url: "https://www.instagram.com/factoria_f5/p/DgcnX59lA4h/",
  },
  {
    id: 2,
    title: "Masterclass de análisis de datos con Naturgy",
    caption:
      "Las coders de P7 de IA School Madrid participaron en una masterclass de análisis de datos junto a voluntariado de Naturgy.",
    date: "27 nov 2026",
    image: post2,
    url: "https://www.instagram.com/factoria_f5/p/DgQYzKrFbOJ/",
  },
  {
    id: 3,
    title: "Curso gratuito de IA para pymes en Zaragoza",
    caption:
      "Nueva edición del curso gratuito de IA para pymes de comercio y servicios junto al Ayuntamiento de Zaragoza y Microsoft.",
    date: "26 nov 2026",
    image: post3,
    url: "https://www.instagram.com/factoria_f5/reel/DgNK4m4z_dH/",
  },
  {
    id: 4,
    title: "Inicio de la P3 de AWS re/Start en Madrid",
    caption:
      "Arranca la P3 de AWS re/Start en Madrid creando equipo y preparándose para una nueva etapa profesional.",
    date: "25 nov 2026",
    image: post4,
    url: "https://www.instagram.com/factoria_f5/p/DgLPfL8Fect/",
  },
  {
    id: 5,
    title: "Tu primer portfolio no necesita una app revolucionaria",
    caption:
      "Elige una necesidad cercana, prepara una primera versión pequeña y explica tus decisiones y aprendizajes.",
    date: "24 nov 2026",
    image: post5,
    url: "https://www.instagram.com/factoria_f5/p/DgIxLQrla8-/",
  },
  {
    id: 6,
    title: "HackMeridian 2026 en Lisboa",
    caption:
      "Coders de Femcoders Barcelona e IA School Barcelona comparten cómo vivieron HackMeridian 2026 en Lisboa.",
    date: "20 nov 2026",
    image: post6,
    url: "https://www.instagram.com/factoria_f5/reel/Df91JnoDlTt/",
  },
];

function SocialFeed() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentPost = instagramPosts[currentIndex];

  function handlePrev() {
    setCurrentIndex((prev) => (prev === 0 ? instagramPosts.length - 1 : prev - 1));
  }

  function handleNext() {
    setCurrentIndex((prev) => (prev === instagramPosts.length - 1 ? 0 : prev + 1));
  }

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      {/* Cabecera de la tarjeta @factoria_f5 */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <a
          href="https://www.instagram.com/factoria_f5/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 hover:opacity-80"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fe4702] text-xs font-bold text-white"
          >
            F5
          </span>
          <div>
            <h2 className="text-sm font-bold text-[#111827]">@factoria_f5</h2>
            <p className="text-xs text-gray-500">Últimas publicaciones en Instagram</p>
          </div>
        </a>

        <img src={instagramIcon} alt="" width="20" height="20" className="h-5 w-5" />
      </div>

      {/* Tarjeta clicable del carrusel que abre la publicación real en Instagram */}
      <a
        href={currentPost.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-xl border border-gray-200 bg-[#F4F5F7] transition hover:border-[#fe4702]"
      >
        <img
          src={currentPost.image}
          alt={currentPost.title}
          width="640"
          height="640"
          className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
        />

        <div className="space-y-1.5 bg-white p-4">
          <div className="flex items-center justify-between gap-2 text-xs text-gray-500">
            <span>{currentPost.date}</span>
            <span>
              {currentIndex + 1} / {instagramPosts.length}
            </span>
          </div>
          <h3 className="text-sm font-bold text-[#111827]">{currentPost.title}</h3>
          <p className="text-xs text-gray-600">{currentPost.caption}</p>
          <span className="inline-block pt-1 text-xs font-semibold text-[#fe4702] group-hover:underline">
            Ver publicación en Instagram →
          </span>
        </div>
      </a>

      {/* Controles del carrusel (Anterior / Puntos / Siguiente) */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Publicación anterior"
          className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-[#111827] transition hover:border-[#fe4702] hover:text-[#fe4702]"
        >
          ← Anterior
        </button>

        <div className="flex items-center gap-2">
          {instagramPosts.map((post, index) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Ir a la publicación ${index + 1}: ${post.title}`}
              aria-current={index === currentIndex ? "true" : undefined}
              className={`h-2.5 w-2.5 rounded-full transition ${
                index === currentIndex ? "bg-[#fe4702]" : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Siguiente publicación"
          className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-[#111827] transition hover:border-[#fe4702] hover:text-[#fe4702]"
        >
          Siguiente →
        </button>
      </div>
    </section>
  );
}

export default SocialFeed;
