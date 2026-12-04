'use client'

import { FormEvent, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Loader2, Plus, Trash2, CheckCircle2, Users } from 'lucide-react'
import { AGE_RANGES } from '@/data/party'
import type { GuestInput } from '@/lib/types'

function newGuest(): GuestInput {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    fullName: '',
    ageRange: '',
  }
}

export default function RsvpForm() {
  const [responsibleName, setResponsibleName] = useState('')
  const [guests, setGuests] = useState<GuestInput[]>([newGuest()])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [successCount, setSuccessCount] = useState<number | null>(null)

  const total = guests.length
  const canRemove = useMemo(() => guests.length > 1, [guests.length])

  function updateGuest(id: string, patch: Partial<GuestInput>) {
    setGuests((prev) => prev.map((g) => (g.id === id ? { ...g, ...patch } : g)))
  }

  function removeGuest(id: string) {
    if (!canRemove) return
    setGuests((prev) => prev.filter((g) => g.id !== id))
    setErrors((prev) => {
      const next = { ...prev }
      delete next[`${id}-name`]
      delete next[`${id}-age`]
      return next
    })
  }

  function validate() {
    const next: Record<string, string> = {}
    guests.forEach((g) => {
      if (!g.fullName.trim()) next[`${g.id}-name`] = 'Informe o nome completo'
      if (!g.ageRange) next[`${g.id}-age`] = 'Selecione a faixa etária'
    })
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setFormError('')
    if (!validate()) return

    setSubmitting(true)
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          responsibleName: responsibleName.trim() || undefined,
          guests: guests.map((g) => ({
            fullName: g.fullName.trim(),
            ageRange: g.ageRange,
          })),
        }),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string; guestCount?: number }
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Falha ao confirmar')
      }
      setSuccessCount(data.guestCount ?? guests.length)
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Erro ao enviar')
    } finally {
      setSubmitting(false)
    }
  }

  if (successCount !== null) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-[1.75rem] bg-white p-8 text-center shadow-soft ring-1 ring-blush-100"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-blush-400" aria-hidden />
        <h3 className="mt-4 font-display text-3xl text-ink-900">Presença confirmada! 💖</h3>
        <p className="mt-3 text-ink-700">
          Agradecemos por confirmar! Estamos muito felizes em ter você com a gente nesse dia
          especial!
        </p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-blush-50 px-4 py-2 text-sm font-medium text-blush-500">
          <Users className="h-4 w-4" aria-hidden />
          {successCount} {successCount === 1 ? 'convidado confirmado' : 'convidados confirmados'}
        </p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="responsible" className="text-sm font-medium text-ink-800">
          Seu nome <span className="font-normal text-ink-600">(opcional)</span>
        </label>
        <input
          id="responsible"
          value={responsibleName}
          onChange={(e) => setResponsibleName(e.target.value)}
          placeholder="Quem está confirmando"
          className="mt-2 min-h-[52px] w-full rounded-2xl border border-blush-100 bg-white px-4 text-base text-ink-900 outline-none transition focus:ring-4 focus:ring-gold-300/40"
        />
      </div>

      <div className="flex items-center justify-between">
        <p className="inline-flex items-center gap-2 text-sm font-medium text-ink-800">
          <Users className="h-4 w-4 text-lilac-500" aria-hidden />
          {total} {total === 1 ? 'convidado' : 'convidados'}
        </p>
      </div>

      <AnimatePresence initial={false}>
        {guests.map((guest, index) => (
          <motion.div
            key={guest.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-[1.5rem] bg-white p-4 shadow-card ring-1 ring-lilac-100 sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-ink-800">Convidado {index + 1}</p>
              {canRemove ? (
                <button
                  type="button"
                  onClick={() => removeGuest(guest.id)}
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-full px-3 text-xs font-medium text-ink-600 hover:bg-blush-50 hover:text-blush-500"
                  aria-label={`Remover convidado ${index + 1}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remover
                </button>
              ) : null}
            </div>

            <label className="block text-sm text-ink-700" htmlFor={`${guest.id}-name`}>
              Nome completo
            </label>
            <input
              id={`${guest.id}-name`}
              value={guest.fullName}
              onChange={(e) => updateGuest(guest.id, { fullName: e.target.value })}
              placeholder="Digite o nome do convidado"
              className="mt-1.5 min-h-[52px] w-full rounded-2xl border border-blush-100 bg-blush-50/40 px-4 text-base outline-none focus:ring-4 focus:ring-gold-300/40"
              aria-invalid={Boolean(errors[`${guest.id}-name`])}
            />
            {errors[`${guest.id}-name`] ? (
              <p className="mt-1 text-xs text-blush-500">{errors[`${guest.id}-name`]}</p>
            ) : null}

            <label className="mt-4 block text-sm text-ink-700" htmlFor={`${guest.id}-age`}>
              Idade
            </label>
            <select
              id={`${guest.id}-age`}
              value={guest.ageRange}
              onChange={(e) =>
                updateGuest(guest.id, {
                  ageRange: e.target.value as GuestInput['ageRange'],
                })
              }
              className="mt-1.5 min-h-[52px] w-full appearance-none rounded-2xl border border-lilac-100 bg-lilac-50/40 px-4 text-base outline-none focus:ring-4 focus:ring-gold-300/40"
              aria-invalid={Boolean(errors[`${guest.id}-age`])}
            >
              <option value="">Selecione a faixa etária</option>
              {AGE_RANGES.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {errors[`${guest.id}-age`] ? (
              <p className="mt-1 text-xs text-blush-500">{errors[`${guest.id}-age`]}</p>
            ) : null}
          </motion.div>
        ))}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setGuests((prev) => [...prev, newGuest()])}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-dashed border-lilac-300 bg-white/70 px-4 text-sm font-semibold text-lilac-500 transition hover:bg-lilac-50"
      >
        <Plus className="h-4 w-4" />
        Adicionar outro convidado
      </button>

      {formError ? (
        <p className="rounded-2xl bg-blush-50 px-4 py-3 text-sm text-blush-500" role="alert">
          {formError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blush-400 to-lilac-400 px-6 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-soft transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Enviando...
          </>
        ) : (
          'Confirmar presença'
        )}
      </button>
    </form>
  )
}
