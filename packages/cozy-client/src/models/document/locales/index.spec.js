import { getBoundT, getLocalizer } from './index'

describe('getBoundT', () => {
  const t = getBoundT('en')

  it('should return singular translation by default (without options param)', () => {
    const res = t('Scan.items.national_id_card')

    expect(res).toBe('ID card')
  })
  it('should return translation if it has no pluralization pipes', () => {
    const res = t('Scan.items.health')

    expect(res).toBe('Health')
  })
  it('should return "default value" option', () => {
    const res = t('Scan.items.unknown_key', { _: 'default value' })

    expect(res).toBe('default value')
  })

  it.each`
    smart_count  | lang    | expected
    ${undefined} | ${'en'} | ${'ID card'}
    ${1}         | ${'en'} | ${'ID card'}
    ${2}         | ${'en'} | ${'ID cards'}
    ${2}         | ${'es'} | ${'Documentos de identidad'}
    ${5}         | ${'ru'} | ${'Удостоверения личности'}
  `(
    'should return the translation in $lang for smart_count: $smart_count',
    ({ smart_count, lang, expected }) => {
      const t = getBoundT(lang)
      const res = t('Scan.items.national_id_card', { smart_count })

      expect(res).toBe(expected)
    }
  )
})

describe('getLocalizer', () => {
  it.each`
    lang    | smart_count | expected
    ${'ru'} | ${1}        | ${'день'}
    ${'ru'} | ${3}        | ${'дня'}
    ${'ru'} | ${5}        | ${'дней'}
    ${'ru'} | ${21}       | ${'день'}
    ${'vi'} | ${1}        | ${'ngày'}
    ${'vi'} | ${5}        | ${'ngày'}
  `(
    'should use the plural rules of $lang for smart_count: $smart_count',
    ({ lang, smart_count, expected }) => {
      const t = getLocalizer(lang)

      expect(t('Scan.qualification.information.day', { smart_count })).toBe(
        expected
      )
    }
  )
})
