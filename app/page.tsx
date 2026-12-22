"use client";

import { ArrowUpRight, Anchor, Fish, Waves, FlaskConical, PackageCheck, Globe2, Camera, Mail, MapPin, Phone, Menu, X } from "lucide-react";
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

      <section className="contact section-pad" id="contacto"><div className="container contact-grid"><div><div className="eyebrow light">06 / CONTACTO</div><h2>Conversemos<br/><em>de oportunidades.</em></h2><p>Cuéntanos sobre tu requerimiento, producto o proyecto. Estamos en Puerto Montt, conectados con el sur de Chile.</p></div><div className="contact-details"><a href={`mailto:${brand.email}`}><Mail/>{brand.email}<ArrowUpRight/></a><a href={`tel:${brand.phone.replace(/\s/g, "")}`}><Phone/>{brand.phone}<ArrowUpRight/></a><div><MapPin/>{brand.address}</div><a className="contact-button" href={`mailto:${brand.email}?subject=Consulta%20SELKIS`}>Escribir a SELKIS <ArrowUpRight/></a></div></div></section>
      <footer className="footer"><div className="container footer-inner"><a href="#inicio" className="footer-brand"><img src={brand.logo} alt="SELKIS"/><span>DEL SUR DE CHILE AL MUNDO.</span></a><span>© {new Date().getFullYear()} SELKIS SpA. Todos los derechos reservados.</span><a href="#inicio">VOLVER ARRIBA ↑</a></div></footer>
    </main>
  );
}
"use client";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Anchor, Fish, Camera } from "lucide-react";

const brand = {
  name: "SELKIS SpA",
  tagline: "Comercialización de productos del mar y alimentos del sur de Chile",
  logo: "/LOGO_SELKIS_TRANSPARENT_v2.png",
  primary: "#D90429",
  email: "rodrigo@selkis.cl",
  phone: "+56 9 9099 8104",
  address: "Volcán Lascar 108, Brisas del Norte, Puerto Montt",
};

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="h-1 w-full" style={{ backgroundColor: brand.primary }} />
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-neutral-200">
        <nav className="container h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 flex items-center overflow-hidden">
              <img src={brand.logo} alt="SELKIS" className="h-8 w-auto object-contain" />
            </div>
            <span className="font-semibold">Selkis - Alimentos y Productos del Mar</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#servicios" className="header-link">Servicios</a>
            <a href="#proyecto" className="header-link">Proyecto Turismo</a>
            <a href="#contacto" className="header-link">Contacto</a>
            <a href="#nosotros" className="header-link">Nosotros</a>
          </div>
          <div className="hidden md:block">
            <a className="btn btn-primary" href="#contacto">Escríbenos</a>
          </div>
        </nav>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0" aria-hidden>
          <svg className="w-full h-full opacity-5" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor={brand.primary} />
              </linearGradient>
            </defs>
            <rect width="800" height="600" fill="url(#g)" />
          </svg>
        </div>

        <div className="container py-20">
          <div className="grid lg:grid-cols-2 items-center gap-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl sm:text-5xl font-black leading-tight">
                Productos del mar con <span style={{ color: brand.primary }}>origen</span> y <span className="whitespace-nowrap">confianza</span>
              </h1>
              <p className="mt-4 text-neutral-600 max-w-xl">
                {brand.tagline}. Operamos desde Puerto Montt con red logística, cumplimiento normativo y foco en relaciones de largo plazo.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#contacto" className="btn btn-primary">Cotizar ahora</a>
                <a href="#servicios" className="btn btn-outline">Ver servicios</a>
              </div>
              <div className="mt-6 flex items-center gap-6 text-sm text-neutral-500">
                <div className="flex items-center gap-2"><Anchor className="h-4 w-4" /> Cadenas de suministro confiables</div>
                <div className="flex items-center gap-2"><Fish className="h-4 w-4" /> Calidad y trazabilidad</div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <div className="card">
                <div className="card-body space-y-3 text-sm">
                  <div className="flex items-center gap-3"><Mail className="h-4 w-4" /><a href={`mailto:${brand.email}`} className="underline">{brand.email}</a></div>
                  <div className="flex items-center gap-3"><Phone className="h-4 w-4" /><a href={`tel:${brand.phone.replace(/\s/g, "")}`} className="underline">{brand.phone}</a></div>
                  <div className="flex items-center gap-3"><MapPin className="h-4 w-4" /><span>{brand.address}</span></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="servicios" className="section-muted">
        <div className="container">
          <div className="mb-10">
            <h2 className="text-3xl font-black">Servicios</h2>
            <p className="text-neutral-600 mt-2 max-w-2xl">Abastecemos y comercializamos productos del mar y alimentos con foco en calidad, cumplimiento y entrega oportuna.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="card"><div className="card-body">
              <div className="flex items-center gap-2 text-lg font-semibold"><Fish className="h-5 w-5" /> Comercialización de productos del mar</div>
              <p className="mt-2 text-sm text-neutral-600">Sourcing y venta de especies frescas y congeladas (ej. congrio, mejillón, salmón). Trazabilidad y coordinación logística.</p>
            </div></div>

            <div className="card"><div className="card-body">
              <div className="flex items-center gap-2 text-lg font-semibold"><Anchor className="h-5 w-5" /> Trading y desarrollo de alimentos</div>
              <p className="mt-2 text-sm text-neutral-600">Desarrollo de marcas y presentaciones; coordinación de maquilas, envases y etiquetado. Enfoque en calidad y cumplimiento.</p>
            </div></div>

            <div className="card"><div className="card-body">
              <div className="flex items-center gap-2 text-lg font-semibold"><Camera className="h-5 w-5" /> Turismo: cámaras 24/7</div>
              <p className="mt-2 text-sm text-neutral-600">Proyecto turístico de cámaras panorámicas 24/7 en Isla Tenglo y futuras ciudades, para promoción territorial y alianzas.</p>
            </div></div>
          </div>
        </div>
      </section>

      <section id="proyecto" className="section">
        <div className="container grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-black">Cámaras Panorámicas 24/7</h2>
            <p className="text-neutral-600 mt-3">Presentamos Puerto Montt al mundo con transmisiones en vivo desde puntos icónicos. Buscamos alianzas con municipios, cámaras de comercio y marcas que quieran visibilidad permanente.</p>
            <ul className="mt-4 list-disc pl-5 text-neutral-700 space-y-1">
              <li>Transmisión estable a YouTube Live</li>
              <li>Cobertura: mar, Angelmó y ciudad (vistas alternadas)</li>
              <li>Gestión de permisos y operación técnica</li>
            </ul>
            <div className="mt-6">
              <a href="#contacto" className="btn btn-primary">Quiero más info</a>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden ring-1 ring-neutral-200">
            <img src="/hero-puerto-montt.jpg" alt="Vista panoramica Puerto Montt" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section id="nosotros" className="section-muted">
        <div className="container grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl font-black">Nosotros</h2>
            <p className="mt-3 text-neutral-700">Nacimos en el sur de Chile, conectando productores con mercados en base a confianza, cumplimiento y resultados. Integramos experiencia en comercialización de productos del mar, desarrollo de alimentos y proyectos de promoción territorial.</p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="card"><div className="card-body"><div className="text-base font-semibold">Cumplimiento</div><p className="text-sm text-neutral-600 mt-1">Normativa sanitaria, SERNAPESCA y cadenas certificadas.</p></div></div>
              <div className="card"><div className="card-body"><div className="text-base font-semibold">Logística</div><p className="text-sm text-neutral-600 mt-1">Coordinación de orígenes, frío y entregas a tiempo.</p></div></div>
            </div>
          </div>
          <div className="rounded-2xl ring-1 ring-neutral-200 p-6">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="font-semibold">Razón social</div><div>SELKIS SpA</div>
              <div className="font-semibold">RUT</div><div>78.096.849-4</div>
              <div className="font-semibold">Representante</div><div>Rodrigo Andrés Rubilar</div>
              <div className="font-semibold">Dirección</div><div>{brand.address}</div>
              <div className="font-semibold">Email</div><div><a className="underline" href={`mailto:${brand.email}`}>{brand.email}</a></div>
              <div className="font-semibold">Teléfono</div><div><a className="underline" href={`tel:${brand.phone.replace(/\s/g, "")}`}>{brand.phone}</a></div>
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="section">
        <div className="container">
          <div className="mb-10">
            <h2 className="text-3xl font-black">Contacto</h2>
            <p className="text-neutral-600 mt-2">Cuéntanos qué necesitas. Te respondemos a la brevedad.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="card">
              <div className="card-body space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input className="input" placeholder="Nombre" />
                  <input className="input" placeholder="Email" />
                </div>
                <textarea className="textarea" placeholder="Mensaje" rows={6}></textarea>
                <div className="flex items-center gap-3">
                  <a className="btn btn-primary" href={`mailto:${brand.email}?subject=Contacto%20SELKIS&body=`}>Enviar</a>
                  <a href={`mailto:${brand.email}`} className="underline text-sm">o escribir directo</a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl ring-1 ring-neutral-200 p-6 space-y-4">
              <div className="flex items-center gap-3"><Mail className="h-5 w-5" /><a className="underline" href={`mailto:${brand.email}`}>{brand.email}</a></div>
              <div className="flex items-center gap-3"><Phone className="h-5 w-5" /><a className="underline" href={`tel:${brand.phone.replace(/\s/g, "")}`}>{brand.phone}</a></div>
              <div className="flex items-center gap-3"><MapPin className="h-5 w-5" /><span>{brand.address}</span></div>
              <div className="pt-4 text-sm text-neutral-500">Horario de atención: Lun–Vie 9:00–18:00 (GMT-3)</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container py-10 text-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-8 flex items-center overflow-hidden">
              <img src={brand.logo} alt="SELKIS" className="h-8 w-auto object-contain" />
            </div>
            <span>© {new Date().getFullYear()} {brand.name}. Todos los derechos reservados.</span>
          </div>
          <div className="flex items-center gap-6 text-neutral-600">
            <a href="#servicios" className="header-link">Servicios</a>
            <a href="#proyecto" className="header-link">Proyecto</a>
            <a href="#contacto" className="header-link">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
