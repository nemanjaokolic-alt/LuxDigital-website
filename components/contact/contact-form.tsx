'use client'

import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'
import { services } from '@/lib/site-data'

type Fields = {
  ime: string
  prezime: string
  email: string
  telefon: string
  kompanija: string
  usluga: string
  poruka: string
}

const initial: Fields = {
  ime: '',
  prezime: '',
  email: '',
  telefon: '',
  kompanija: '',
  usluga: '',
  poruka: '',
}

export function ContactForm() {
  const [values, setValues] = useState<Fields>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  const update = (key: keyof Fields, value: string) => {
    setValues((v) => ({ ...v, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = () => {
    const next: Partial<Record<keyof Fields, string>> = {}
    if (!values.ime.trim()) next.ime = 'Unesite ime'
    if (!values.prezime.trim()) next.prezime = 'Unesite prezime'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Unesite ispravan email'
    if (!values.poruka.trim()) next.poruka = 'Unesite poruku'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitted(true)
    setValues(initial)
  }

  const inputClass =
    'w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-gold focus:ring-2 focus:ring-gold/20'

  return (
    <div className="rounded-[2rem] border border-border bg-card p-7 shadow-xl sm:p-10">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-14 text-center"
          >
            <div className="flex size-16 items-center justify-center rounded-full bg-gold/15 text-gold">
              <Check className="size-8" />
            </div>
            <h3 className="mt-6 font-serif text-2xl text-foreground">Hvala na poruci!</h3>
            <p className="mt-3 max-w-sm text-pretty leading-relaxed text-muted-foreground">
              Vaš upit je uspešno poslat. Naš tim će vas kontaktirati u najkraćem mogućem roku.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              Pošalji novi upit
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={onSubmit}
            noValidate
            className="space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Ime" error={errors.ime}>
                <input
                  className={inputClass}
                  value={values.ime}
                  onChange={(e) => update('ime', e.target.value)}
                  placeholder="Vaše ime"
                  autoComplete="given-name"
                />
              </Field>
              <Field label="Prezime" error={errors.prezime}>
                <input
                  className={inputClass}
                  value={values.prezime}
                  onChange={(e) => update('prezime', e.target.value)}
                  placeholder="Vaše prezime"
                  autoComplete="family-name"
                />
              </Field>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Email" error={errors.email}>
                <input
                  type="email"
                  className={inputClass}
                  value={values.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="vas@email.com"
                  autoComplete="email"
                />
              </Field>
              <Field label="Telefon">
                <input
                  type="tel"
                  className={inputClass}
                  value={values.telefon}
                  onChange={(e) => update('telefon', e.target.value)}
                  placeholder="+381 ..."
                  autoComplete="tel"
                />
              </Field>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Kompanija">
                <input
                  className={inputClass}
                  value={values.kompanija}
                  onChange={(e) => update('kompanija', e.target.value)}
                  placeholder="Naziv kompanije"
                  autoComplete="organization"
                />
              </Field>
              <Field label="Usluga">
                <select
                  className={`${inputClass} appearance-none`}
                  value={values.usluga}
                  onChange={(e) => update('usluga', e.target.value)}
                >
                  <option value="">Izaberite uslugu</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Poruka" error={errors.poruka}>
              <textarea
                rows={5}
                className={`${inputClass} resize-none`}
                value={values.poruka}
                onChange={(e) => update('poruka', e.target.value)}
                placeholder="Recite nam nešto više o vašem projektu..."
              />
            </Field>

            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 sm:w-auto"
            >
              Pošalji upit
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-foreground">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-destructive">{error}</span>}
    </label>
  )
}
