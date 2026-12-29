import HCaptcha from '@hcaptcha/react-hcaptcha'
import { useEffect, useRef, useState, type InputHTMLAttributes, type SubmitEvent } from 'react'
import { HCAPTCHA_SITEKEY, WEB3FORMS_KEY, WEB3FORMS_URL } from '../config'
import type { Content, Locale } from '../i18n'
import { Section } from './Section'

type FieldName = 'name' | 'email' | 'phone' | 'message'
type Errors = Partial<Record<FieldName | 'captcha' | 'send', string>>

const FIELDS: FieldName[] = ['name', 'email', 'phone', 'message']
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[\d\s().-]{7,25}$/
const TIMEOUT_MS = 20_000

const control =
  'mt-2 block w-full rounded-lg border border-control bg-field px-4 py-3 text-ink aria-invalid:border-danger aria-invalid:ring-1 aria-invalid:ring-danger'

function validate(values: Record<FieldName, string>, messages: Content['contact']['errors']): Errors {
  const errors: Errors = {}
  if (!values.name) errors.name = messages.name
  if (!EMAIL.test(values.email)) errors.email = messages.email
  if (values.phone && !PHONE.test(values.phone)) errors.phone = messages.phone
  if (!values.message) errors.message = messages.message
  return errors
}

export function Contact({ t, locale }: { t: Content['contact']; locale: Locale }) {
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  // hCaptcha se carga al empezar a usar el formulario, no al visitar la página.
  const [showCaptcha, setShowCaptcha] = useState(false)
  const [dark, setDark] = useState(false)
  const [token, setToken] = useState('')
  const captcha = useRef<HCaptcha>(null)
  const sentTitle = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (status === 'sent') sentTitle.current?.focus()
  }, [status])

  const startCaptcha = () => {
    if (showCaptcha) return
    setDark(matchMedia('(prefers-color-scheme: dark)').matches)
    setShowCaptcha(true)
  }

  const clearError = (key: keyof Errors) => setErrors((prev) => ({ ...prev, [key]: undefined }))

  async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = new FormData(form)
    const values = Object.fromEntries(FIELDS.map((f) => [f, String(data.get(f) ?? '').trim()])) as Record<
      FieldName,
      string
    >

    const found = validate(values, t.errors)
    const firstInvalid = FIELDS.find((f) => found[f])
    if (!token) {
      found.captcha = t.errors.captcha
      startCaptcha()
    }
    setErrors(found)
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    if (!token) return

    setStatus('sending')
    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: t.subject,
          language: locale,
          ...values,
          'h-captcha-response': token,
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error('Web3Forms rechazó el envío')
      setShowCaptcha(false)
      setStatus('sent')
    } catch {
      setErrors({ send: t.errors.send })
      setStatus('idle')
      captcha.current?.resetCaptcha()
    }
    // El token solo sirve para un envío.
    setToken('')
  }

  if (status === 'sent') {
    return (
      <Section id="contact" title={t.title}>
        <h3 ref={sentTitle} tabIndex={-1} className="text-2xl font-bold text-accent outline-none">
          {t.successTitle}
        </h3>
        <p className="mt-3 text-lg">{t.success}</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 min-h-11 cursor-pointer font-semibold text-accent underline underline-offset-4"
        >
          {t.another}
        </button>
      </Section>
    )
  }

  const field = (name: FieldName, label: string, optional = false, hint?: string) => {
    const error = errors[name]
    const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(' ')
    return {
      label: (
        <label htmlFor={name} className="font-semibold">
          {label}
          {optional && <span className="font-normal text-muted"> ({t.optional})</span>}
        </label>
      ),
      props: {
        id: name,
        name,
        required: !optional,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy || undefined,
        onChange: () => error && clearError(name),
        className: control,
      },
      notes: (
        <>
          {hint && (
            <p id={`${name}-hint`} className="mt-2 text-sm text-muted">
              {hint}
            </p>
          )}
          {error && <ErrorText id={`${name}-error`}>{error}</ErrorText>}
        </>
      ),
    }
  }

  const input = (
    name: FieldName,
    label: string,
    attrs: InputHTMLAttributes<HTMLInputElement>,
    optional?: boolean,
    hint?: string,
  ) => {
    const f = field(name, label, optional, hint)
    return (
      <div>
        {f.label}
        <input {...f.props} {...attrs} />
        {f.notes}
      </div>
    )
  }

  const message = field('message', t.message)

  return (
    <Section id="contact" title={t.title}>
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-[13rem_1fr]">
        <p className="text-lg leading-relaxed text-pretty text-muted">{t.intro}</p>
        {/* action y method evitan que los datos acaben en la URL si se envía antes de cargar el JavaScript. */}
        <form
          action={WEB3FORMS_URL}
          method="post"
          noValidate
          onSubmit={onSubmit}
          // Con el botón no: el captcha lo desplazaría a mitad del clic y el envío se perdería.
          onFocus={(event) => event.target instanceof HTMLButtonElement || startCaptcha()}
          className="max-w-xl space-y-6"
        >
          <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
          {input('name', t.name, { type: 'text', autoComplete: 'name', maxLength: 100 })}
          {input('email', t.email, { type: 'email', autoComplete: 'email', maxLength: 200, spellCheck: false })}
          {input('phone', t.phone, { type: 'tel', autoComplete: 'tel', maxLength: 25 }, true, t.phoneHint)}
          <div>
            {message.label}
            <textarea {...message.props} rows={6} maxLength={3000} className={`${control} resize-none`} />
            {message.notes}
          </div>

          {showCaptcha && (
            <div>
              <div className="min-h-[78px]">
                <HCaptcha
                  ref={captcha}
                  sitekey={HCAPTCHA_SITEKEY}
                  languageOverride={locale}
                  theme={dark ? 'dark' : 'light'}
                  reCaptchaCompat={false}
                  sentry={false}
                  onVerify={(value) => {
                    setToken(value)
                    clearError('captcha')
                  }}
                  onExpire={() => setToken('')}
                  onError={() => {
                    setToken('')
                    setErrors((prev) => ({ ...prev, captcha: t.errors.captchaLoad }))
                  }}
                />
              </div>
              {errors.captcha && <ErrorText>{errors.captcha}</ErrorText>}
            </div>
          )}

          <div>
            <button
              type="submit"
              aria-disabled={status === 'sending'}
              className="min-h-12 cursor-pointer rounded-lg bg-accent px-6 font-semibold text-on-accent hover:bg-ink hover:text-page aria-disabled:cursor-progress aria-disabled:opacity-70"
            >
              {status === 'sending' ? t.sending : t.submit}
            </button>
            {errors.send && <ErrorText>{errors.send}</ErrorText>}
            <p className="mt-4 text-sm leading-relaxed text-muted">{t.privacy}</p>
          </div>
        </form>
      </div>
    </Section>
  )
}

function ErrorText({ id, children }: { id?: string; children: string }) {
  return (
    <p id={id} role="alert" className="mt-2 text-sm font-semibold text-danger">
      {children}
    </p>
  )
}
