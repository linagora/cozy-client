import Polyglot from 'node-polyglot'

import deLocale from './de.json'
import enLocale from './en.json'
import esLocale from './es.json'
import frLocale from './fr.json'
import itLocale from './it.json'
import ruLocale from './ru.json'
import viLocale from './vi.json'

const locales = {
  en: enLocale,
  fr: frLocale,
  es: esLocale,
  de: deLocale,
  it: itLocale,
  ru: ruLocale,
  vi: viLocale
}

const polyglots = {}
const langs = ['fr', 'en', 'es', 'de', 'it', 'ru', 'vi']
for (const lang of langs) {
  const polyglot = new Polyglot({ locale: lang })
  polyglot.extend(locales[lang])
  polyglots[lang] = polyglot
}

/**
 * @param {string} lang - fr, en, etc
 * @returns {(label: string, opts?: {smart_count?: number}) => string}
 */
const getBoundT = lang => {
  const t = getLocalizer(lang)

  return (label, opts = {}) =>
    t(label, { ...opts, smart_count: opts?.smart_count || 1 })
}

/**
 * @param {string} lang - fr, en, etc
 * @returns {Function} - localization function
 */
const getLocalizer = lang => {
  const polyglot = polyglots[lang] || polyglots['en']
  const t = polyglot.t.bind(polyglot)
  return t
}

export { getBoundT, getLocalizer }
