import "./Gallery.scss";

export default function Gallery() {
  const photos = [
    {
      id: 1,
      src: "/assets/images/gallery/gallery-1.jpg",
      alt: "Концерт 1",
    },
    {
      id: 2,
      src: "/assets/images/gallery/gallery-2.jpg",
      alt: "Концерт 2",
    },
    {
      id: 3,
      src: "/assets/images/gallery/gallery-3.jpg",
      alt: "Концерт 3",
    },
    {
      id: 4,
      src: "/assets/images/gallery/gallery-4.jpg",
      alt: "Концерт 4",
    },
    {
      id: 5,
      src: "/assets/images/gallery/gallery-5.jpg",
      alt: "Концерт 5",
    },
    {
      id: 6,
      src: "/assets/images/gallery/gallery-6.jpg",
      alt: "Концерт 6",
    },
  ];

  return (
    <section id="gallery" className="gallery">
      <div className="gallery__container container">
        <h2 className="gallery__title section-title">Галерея</h2>

        <ul className="gallery__grid grid-gallery">
          {photos.map((p) => (
            <li key={p.id} className="grid-gallery__item gallery-item">
              <img className="gallery-item__img" src={p.src} alt={p.alt} />
              <figcaption className="gallery-item__caption">{p.alt}</figcaption>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
