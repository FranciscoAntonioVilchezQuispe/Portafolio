'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronDown, Download, ArrowRight } from 'lucide-react'
import { BRAND_NAME, AVAILABLE } from '@/lib/config'
import { fadeInUp } from '@/lib/animations'

export function Hero() {
  const brandWords = BRAND_NAME.trim().split(/\s+/)
  const displayName =
    brandWords.length >= 4 ? `${brandWords[0]} ${brandWords[2]}` : BRAND_NAME

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16 sm:py-16">
      {/* Blobs decorativos */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-(--accent-primary)/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-(--accent-secondary)/10 rounded-full blur-3xl" />
      </div>

      {/* Contenedor principal */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Columna Izquierda: Información */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-5 order-2 lg:order-1">
            
            {/* Badge de disponibilidad */}
            <motion.div variants={fadeInUp} initial="hidden" animate="visible" custom={0}>
              {AVAILABLE && (
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-(--success-strong)/30 bg-(--success-strong)/10 text-(--success) text-xs sm:text-sm font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute h-full w-full rounded-full bg-(--success) opacity-75" />
                    <span className="relative rounded-full h-2 w-2 bg-(--success-strong)" />
                  </span>
                  Disponible para proyectos
                </span>
              )}
            </motion.div>

            {/* Saludo + nombre */}
            <motion.div variants={fadeInUp} initial="hidden" animate="visible" custom={0.1} className="space-y-2">
              <p className="text-(--text-muted) text-base sm:text-lg font-medium">Hola, soy</p>
              <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight gradient-text pb-1">
                {displayName}
              </h1>
              <h2 className="text-lg sm:text-2xl lg:text-3xl text-(--accent-secondary) font-semibold tracking-tight">
                Arquitecto de Software &amp; Full-Stack Senior
              </h2>
            </motion.div>

            {/* Descripción */}
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="text-(--text-muted) text-base sm:text-lg max-w-2xl leading-relaxed"
            >
              Ingeniero de Software Full-Stack enfocado en soluciones corporativas robustas. 
              Especializado en microservicios (.NET 8, FastAPI), ecosistemas ERP (Odoo 19), 
              aplicaciones móviles nativas (Kotlin) e integraciones seguras en la nube.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.3}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1"
            >
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-(--accent-primary) hover:bg-(--accent-primary-hover) text-(--overlay-fg) font-semibold transition-colors shadow-lg shadow-(color:--glow-indigo)/25"
              >
                Explorar Proyectos
                <ArrowRight size={16} />
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-(--border) bg-(--bg-surface)/70 text-(--text-primary) hover:border-(--accent-secondary)/50 hover:text-(--accent-secondary) transition-colors font-semibold"
              >
                Contáctame
              </a>
              <a
                href="/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-(--text-muted) hover:text-(--text-primary) transition-colors font-medium underline underline-offset-4 decoration-(--border) hover:decoration-(--accent-primary)"
              >
                <Download size={16} />
                Descargar CV
              </a>
            </motion.div>

          </div>

          {/* Columna Derecha: Retrato integrado */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
              className="relative w-40 h-40 sm:w-60 sm:h-60 lg:w-80 lg:h-80 flex items-center justify-center"
            >
              {/* Marco sutil con gradiente estático */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-(--accent-primary)/60 via-(--accent-secondary)/40 to-transparent p-[2px]" />
              <div className="relative w-full h-full rounded-full bg-(--bg-surface) overflow-hidden ring-1 ring-(--border) shadow-2xl">
                <Image
                  src="/profile.webp"
                  alt={BRAND_NAME}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 160px, (max-width: 1024px) 240px, 320px"
                  priority
                  unoptimized
                />
                {/* Viñeta sutil para integrar el fondo de la foto con el canvas */}
                <div className="absolute inset-0 rounded-full pointer-events-none bg-gradient-to-t from-(--bg-primary)/55 via-transparent to-transparent shadow-[inset_0_0_28px_rgba(10,10,15,0.45)]" />
              </div>
              {/* Glow en background */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-(--accent-primary) to-(--accent-secondary) opacity-10 blur-3xl -z-10" />
            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-(--text-muted)"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  )
}
