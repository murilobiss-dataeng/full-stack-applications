'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  Baby,
  Castle,
  Gamepad2,
  Smile,
  Sparkles,
  Snowflake,
  Car,
  Accessibility,
  Camera,
  Volume2,
  Users,
  Bath,
} from 'lucide-react'
import { attractions, extraToys, gallery, party, venueHighlights } from '@/data/party'

const icons = {
  Baby,
  Castle,
  Sparkles,
  Smile,
  Gamepad2,
  FerrisWheel: Sparkles,
} as const

const highlightIcons = [Snowflake, Car, Bath, Accessibility, Users, Volume2, Camera, Sparkles]

export default function Attractions() {
  return (
    <section id="espaco" className="bg-white/50 px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-blush-400">O espaço</p>
          <h2 className="mt-3 font-display text-3xl text-ink-900 sm:text-4xl">
            A diversão está garantida!
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-600">
            No {party.venueShort}: {party.tagline.toLowerCase()}.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-3">
          {attractions.map((item, i) => {
            const Icon = icons[item.icon as keyof typeof icons] ?? Sparkles
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="flex gap-4 rounded-[1.5rem] bg-white p-4 shadow-card ring-1 ring-blush-100/80"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blush-100 to-lilac-100 text-blush-500">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <h3 className="font-medium text-ink-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-600">{item.description}</p>
                </div>
              </motion.article>
            )
          })}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {extraToys.map((toy) => (
            <span
              key={toy}
              className="rounded-full bg-lilac-50 px-3 py-1.5 text-xs font-medium text-lilac-500 ring-1 ring-lilac-100"
            >
              {toy}
            </span>
          ))}
        </div>

        <ul className="mt-8 space-y-2.5">
          {venueHighlights.map((text, i) => {
            const Icon = highlightIcons[i % highlightIcons.length]!
            return (
              <li
                key={text}
                className="flex items-start gap-3 rounded-2xl bg-blush-50/80 px-4 py-3 text-sm text-ink-700"
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-blush-400" aria-hidden />
                <span>{text}</span>
              </li>
            )
          })}
        </ul>

        <p className="mt-4 text-center text-xs text-ink-600">{party.durationNote}</p>

        <div className="mt-10">
          <h3 className="font-display text-2xl text-ink-900">Conheça o buffet</h3>
          <p className="mt-1 text-xs text-ink-600">
            Imagens da Unidade Bacacheri ·{' '}
            <a
              href={party.officialSite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lilac-500 underline underline-offset-2"
            >
              buffetstarhappy.com.br
            </a>
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3">
            {gallery.map((img, i) => (
              <figure
                key={img.src}
                className={`relative overflow-hidden rounded-2xl shadow-card ring-1 ring-white/80 ${
                  i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes={i === 0 ? '(max-width: 640px) 100vw, 512px' : '50vw'}
                />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
