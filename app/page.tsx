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
