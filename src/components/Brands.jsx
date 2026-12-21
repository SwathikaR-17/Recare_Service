const brands = [
  { name: "Daikin", logo: "/brands/daikin.webp", style: "daikin" },
  { name: "Voltas", logo: "/brands/voltas.svg.webp", style: "voltas" },
  { name: "Blue Star", logo: "/brands/bluestar.png", style: "blue-star" },
  { name: "General", logo: "/brands/general.png", style: "general" },
  { name: "Mitsubishi", logo: "/brands/mitsubishi.png", style: "mitsubishi" },
  { name: "LG", logo: "/brands/lg.png", style: "lg" },
  { name: "Samsung", logo: "/brands/samsung.jpg", style: "samsung" },
  { name: "Carrier", logo: "/brands/carrier.svg.webp", style: "carrier" },
];

export default function Brands() {
  return (
    <section id="brands" className="brands-section">
      <div className="brands-container">
        <div className="brands-heading">
          <span className="section-tag">BRANDS WE SUPPORT</span>
          <h2>Expertise Across Leading Brands</h2>
          <p>
            Repair and maintenance support for a range of leading
            home appliance and air conditioning brands.
          </p>
        </div>

        <div className="brands-grid">
          {brands.map((brand) => (
            <div className="brand-card" key={brand.name}>
              <div className="brand-logo-wrapper">
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  className={`brand-logo logo-${brand.style}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}