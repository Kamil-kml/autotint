const images = import.meta.glob("../assets/gallery/*.{jpg,jpeg,png}", {
  eager: true,
  import: "default",
});

export default function Gallery() {
  const imageList = Object.values(images);

  return (
    <div className="page">
      <h1>Gallery</h1>
      <p>Our window tinting work</p>

      <div className="gallery-grid">
        {imageList.map((img, index) => (
          <div className="gallery-item" key={index}>
            <img src={img} alt={`Car ${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
