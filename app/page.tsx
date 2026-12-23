"use client";

import { ArrowUpRight, Anchor, Fish, Waves, FlaskConical, PackageCheck, Globe2, Camera, Mail as MailIcon, MapPin, Phone, Menu, X } from "lucide-react";
import { useState } from "react";

const brand = {
  name: "SELKIS SpA",
  logo: "/LOGO_SELKIS_TRANSPARENT_v2.png",
  email: "rodrigo@selkis.cl",
  phone: "+56 9 9099 8104",
  address: "Puerto Montt, Región de Los Lagos, Chile",
};

const products = [
  { name: "Merluza Austral", latin: "Merluccius australis", image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=1100&q=85", desc: "Producto del mar de origen austral, para mercados que valoran calidad y consistencia." },
  { name: "Mejillón Chileno", latin: "Mytilus chilensis", image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1100&q=85", desc: "Una materia prima emblemática del sur de Chile y sus posibilidades de desarrollo." },
  { name: "Salmón", latin: "Productos seleccionados", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1100&q=85", desc: "Alternativas para abastecimiento y comercialización en distintos formatos." },
];

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [{ href: "#productos", label: "Productos" }, { href: "#desarrollo", label: "Desarrollo" }, { href: "#asesorias", label: "Asesorías" }, { href: "#proyectos", label: "Proyectos" }, { href: "#nosotros", label: "Nosotros" }];
  return (
    <main>
      <div className="topline" />
      <header className="site-header">
        <div className="container nav-wrap">
          <a href="#inicio" className="brand-lockup"><img src={brand.logo} alt="SELKIS" /><span>ALIMENTOS · PRODUCTOS DEL MAR</span></a>
          <nav className="desktop-nav">{links.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}</nav>
          <a href="#contacto" className="nav-cta">Hablemos <ArrowUpRight size={16}/></a>
          <button className="mobile-toggle" aria-label="Abrir menú" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
        {menuOpen && <nav className="mobile-nav">{links.map(l => <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>)}<a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a></nav>}
      </header>

      <section className="hero" id="inicio">
        <div className="hero-photo" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="eyebrow light"><span/> PUERTO MONTT · CHILE</div>
          <h1>Del sur de Chile<br/><em>al mundo.</em></h1>
          <p className="hero-lead">Productos del mar · Alimentos · Desarrollo</p>
          <p className="hero-copy">Conectamos el origen, el conocimiento y las oportunidades para desarrollar negocios en torno a los alimentos.</p>
          <div className="hero-actions"><a className="button button-red" href="#productos">Explorar productos <ArrowUpRight size={17}/></a><a className="text-link light-link" href="#nosotros">Conoce SELKIS <span>↗</span></a></div>
        </div>
        <div className="hero-bottom container"><span>01 — ORIGEN Y DESARROLLO</span><span>LOS LAGOS, CHILE</span></div>
      </section>

      <section className="intro section-pad">
        <div className="container intro-grid"><div className="eyebrow">QUIÉNES SOMOS</div><div><h2>Más que comercializar productos,<br/><em>desarrollamos oportunidades.</em></h2><p className="intro-text">Desde el sur de Chile articulamos productos, personas y capacidades para conectar buenas materias primas con nuevos mercados y proyectos.</p></div></div>
      </section>

      <section className="products section-pad" id="productos">
        <div className="container"><div className="section-heading"><div><div className="eyebrow">01 / PRODUCTOS</div><h2>La riqueza del sur,<br/><em>en cada origen.</em></h2></div><p>Una selección de productos del mar con identidad austral y potencial para distintos mercados y aplicaciones.</p></div>
          <div className="product-grid">{products.map((p, i) => <article className="product-card" key={p.name}><div className="product-image" style={{backgroundImage:`url('${p.image}')`}}><span>0{i+1}</span></div><div className="product-info"><div><h3>{p.name}</h3><i>{p.latin}</i></div><p>{p.desc}</p><a href="#contacto" aria-label={`Consultar por ${p.name}`}><ArrowUpRight/></a></div></article>)}</div>
          <div className="other-products"><span>OTROS PRODUCTOS DEL MAR</span><span>Abastecimiento y oportunidades a desarrollar según requerimiento.</span></div>
        </div>
      </section>

      <section className="development section-pad" id="desarrollo"><div className="container development-grid"><div className="development-image"/><div className="development-copy"><div className="eyebrow light">02 / DESARROLLO DE ALIMENTOS</div><h2>De una idea<br/>a un <em>producto.</em></h2><p>Integramos conocimiento y capacidades para acompañar el desarrollo de alimentos: desde la búsqueda de materia prima hasta la definición del proceso y su presentación comercial.</p><div className="process-list"><div><span>01</span> Materias primas y abastecimiento</div><div><span>02</span> Desarrollo y coordinación de procesos</div><div><span>03</span> Envases, etiquetado y presentación</div><div><span>04</span> Análisis y documentación técnica</div></div></div></div></section>

      <section className="advisory section-pad" id="asesorias"><div className="container"><div className="section-heading"><div><div className="eyebrow">03 / ASESORÍAS</div><h2>Conectamos las piezas<br/><em>para avanzar.</em></h2></div><p>Apoyamos a empresas y emprendedores en la búsqueda, coordinación e implementación de soluciones para sus proyectos de alimentos.</p></div><div className="service-grid"><div><FlaskConical/><h3>Procesos y tecnología</h3><p>Evaluación y coordinación de alternativas tecnológicas y productivas.</p></div><div><Anchor/><h3>Proveedores y sourcing</h3><p>Identificación y vinculación con proveedores y materias primas.</p></div><div><PackageCheck/><h3>Maquila y packaging</h3><p>Coordinación de producción, envases, etiquetado y formatos.</p></div><div><Globe2/><h3>Implementación y negocios</h3><p>Desarrollo de oportunidades, documentación y articulación comercial.</p></div></div></div></section>

      <section className="projects section-pad" id="proyectos"><div className="container"><div className="eyebrow light">04 / PROYECTOS E INNOVACIÓN</div><div className="project-layout"><div><div className="project-kicker"><Camera size={18}/> INICIATIVA EN DESARROLLO</div><h2>Puerto Montt<br/><em>Live 24/7.</em></h2><p>Una ventana digital al sur de Chile. Una propuesta de cámaras panorámicas y transmisiones en vivo para acercar la bahía, el paisaje y la actividad de Puerto Montt a personas de todo el mundo.</p><a href="#contacto" className="button button-red">Conocer el proyecto <ArrowUpRight size={17}/></a></div><div className="project-visual"><div className="live-pill"><span/> PROPUESTA EN DESARROLLO</div><div className="project-caption"><strong>PUERTO MONTT · CHILE</strong><span>Una mirada permanente al territorio</span></div></div></div><div className="project-foot"><span>TECNOLOGÍA · TERRITORIO · PROMOCIÓN</span><span>Proyecto sujeto a alianzas, permisos y condiciones de implementación.</span></div></div></section>

      <section className="about section-pad" id="nosotros"><div className="container about-grid"><div className="eyebrow">05 / SELKIS</div><div><h2>Conocemos el sur<br/>porque <em>somos parte de él.</em></h2><p>SELKIS nace en Puerto Montt con una mirada puesta en el potencial productivo del sur de Chile. Trabajamos conectando proveedores, conocimiento, tecnología y mercados para impulsar iniciativas en alimentos y productos del mar.</p><div className="values"><div><Waves/><strong>Origen</strong><span>Identidad y vínculo con el territorio.</span></div><div><Fish/><strong>Conocimiento</strong><span>Comprensión de productos y procesos.</span></div><div><Globe2/><strong>Conexión</strong><span>Oportunidades y relaciones de negocio.</span></div></div></div></div></section>

      <section className="contact section-pad" id="contacto"><div className="container contact-grid"><div><div className="eyebrow light">06 / CONTACTO</div><h2>Conversemos<br/><em>de oportunidades.</em></h2><p>Cuéntanos sobre tu requerimiento, producto o proyecto. Estamos en Puerto Montt, conectados con el sur de Chile.</p></div><div className="contact-details"><a href={`mailto:${brand.email}`}><MailIcon/>{brand.email}<ArrowUpRight/></a><a href={`tel:${brand.phone.replace(/\s/g, "")}`}><Phone/>{brand.phone}<ArrowUpRight/></a><div><MapPin/>{brand.address}</div><a className="contact-button" href={`mailto:${brand.email}?subject=Consulta%20SELKIS`}>Escribir a SELKIS <ArrowUpRight/></a></div></div></section>
      <footer className="footer"><div className="container footer-inner"><a href="#inicio" className="footer-brand"><img src={brand.logo} alt="SELKIS"/><span>DEL SUR DE CHILE AL MUNDO.</span></a><span>© {new Date().getFullYear()} SELKIS SpA. Todos los derechos reservados.</span><a href="#inicio">VOLVER ARRIBA ↑</a></div></footer>
    </main>
  );
}
