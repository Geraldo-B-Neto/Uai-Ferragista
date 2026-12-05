'use client'

import { useActionState } from 'react'
import { solicitarEntrega, type FormState } from '@/lib/supabase/actions'
import styles from './EntregaForm.module.css'

export function EntregaForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(solicitarEntrega, null)
  const err = (campo: string) => state?.errors?.[campo]?.[0]

  return (
    <form action={action} className={styles.form} noValidate>
      <Field name="nome" label="Seu nome" autoComplete="name" error={err('nome')} />
      <Field name="telefone" label="WhatsApp com DDD" type="tel" inputMode="tel" autoComplete="tel" error={err('telefone')} />
      <Field name="endereco" label="Endereço da obra" autoComplete="street-address" error={err('endereco')} />
      <Field name="bairro" label="Bairro (opcional)" error={err('bairro')} />
      <label className={styles.field}>
        <span>O que você precisa? (opcional)</span>
        <textarea name="mensagem" rows={3} maxLength={500} />
      </label>

      {/* Honeypot anti-spam: invisível para pessoas. */}
      <div className={styles.hp} aria-hidden>
        <label>
          Empresa
          <input name="empresa" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? 'Enviando…' : 'Pedir entrega'}
      </button>
      <p role="status" aria-live="polite" className={state?.ok === false ? styles.error : styles.ok}>
        {state?.message}
      </p>
    </form>
  )
}

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & { name: string; label: string; error?: string }

function Field({ name, label, error, ...rest }: FieldProps) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input name={name} aria-invalid={error ? true : undefined} aria-describedby={error ? `${name}-err` : undefined} {...rest} />
      {error && (
        <small id={`${name}-err`} className={styles.error}>
          {error}
        </small>
      )}
    </label>
  )
}
