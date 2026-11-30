import {useMemo, useState, type CSSProperties, type JSX} from 'react'
import {insert, set, setIfMissing, unset, useFormValue, type ArrayOfObjectsInputProps} from 'sanity'
import manifest from '../../web/lib/copy/manifest.json'
import staffKeys from '../../web/lib/cms/staffKeys.json'

/* All texts of one page as a form, with a language switch on top.
   Stored as an array [{_key: <text key>, nl, fr, en}] so every page shares the
   same few field names (Sanity counts distinct field names per dataset). */

type Entry = {key: string; en: string; group: string}
type Page = {id: string; title: string; groups: Array<{name: string; title: string}>; entries: Entry[]}
type Item = {_key: string; _type?: string; nl?: string; fr?: string; en?: string}
type Lang = 'nl' | 'fr' | 'en'

const LANGS: Array<{id: Lang; title: string}> = [
  {id: 'nl', title: 'Nederlands'},
  {id: 'fr', title: 'Français'},
  {id: 'en', title: 'English'},
]

/** FAQ questions are edited under "Questions (FAQ)", not here. */
const FAQ_KEY = /^(tp|nt|gk|pr|cl)_[qa]\d+$/

const box: CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  font: 'inherit',
  fontSize: 14,
  lineHeight: 1.5,
  padding: '8px 10px',
  borderRadius: 3,
  border: '1px solid var(--card-border-color, #ccc)',
  background: 'var(--card-bg-color, #fff)',
  color: 'var(--card-fg-color, #111)',
  resize: 'vertical',
}
const muted: CSSProperties = {color: 'var(--card-muted-fg-color, #6b7280)', fontSize: 12}

export function PageTextsInput(props: ArrayOfObjectsInputProps): JSX.Element {
  const {value, onChange, readOnly} = props
  const pageId = String(useFormValue(['page']) ?? '')
  const page = (manifest.pages as Page[]).find((p) => p.id === pageId)
  const [lang, setLang] = useState<Lang>('nl')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState<Record<string, boolean>>({})

  const byKey = useMemo(() => {
    const m = new Map<string, Item>()
    for (const it of (value ?? []) as Item[]) m.set(it._key, it)
    return m
  }, [value])

  if (!page) return <div style={muted}>This document is not linked to a website page.</div>

  // Staff names and roles come from the Staff list above, not from texts.
  const hidden = new Set((staffKeys as Record<string, string[]>)[page.id] ?? [])
  const entries = page.entries.filter((e) => !hidden.has(e.key) && !(page.id === 'faq' && FAQ_KEY.test(e.key)))
  const q = query.trim().toLowerCase()
  const matches = (e: Entry) => {
    if (!q) return true
    const it = byKey.get(e.key)
    return [e.en, it?.nl, it?.fr, it?.en].some((t) => t?.toLowerCase().includes(q))
  }
  const missing = (l: Lang) => entries.filter((e) => !byKey.get(e.key)?.[l]?.trim()).length

  const write = (key: string, text: string) => {
    const t = text === '' ? undefined : text
    if (byKey.has(key)) {
      onChange(t === undefined ? unset([{_key: key}, lang]) : set(t, [{_key: key}, lang]))
    } else if (t !== undefined) {
      onChange([setIfMissing([]), insert([{_key: key, _type: 'pageTextItem', [lang]: t}], 'after', [-1])])
    }
  }

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', position: 'sticky', top: 0, zIndex: 2, padding: '8px 0', background: 'var(--card-bg-color, #fff)'}}>
        {LANGS.map((l) => {
          const n = missing(l.id)
          const active = l.id === lang
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => setLang(l.id)}
              aria-pressed={active}
              style={{
                font: 'inherit', fontSize: 14, fontWeight: 600, cursor: 'pointer', padding: '6px 12px', borderRadius: 3,
                border: '1px solid var(--card-border-color, #ccc)',
                background: active ? 'var(--card-fg-color, #111)' : 'transparent',
                color: active ? 'var(--card-bg-color, #fff)' : 'var(--card-fg-color, #111)',
              }}
            >
              {l.title}
              {n ? <span style={{marginLeft: 6, fontWeight: 400, opacity: 0.7}}>{n} empty</span> : null}
            </button>
          )
        })}
        <input
          type="search"
          placeholder="Search this page's texts"
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
          style={{...box, width: 'auto', flex: '1 1 200px', resize: undefined}}
        />
      </div>

      {page.groups.map((g, gi) => {
        const rows = entries.filter((e) => e.group === g.name && matches(e))
        if (!rows.length) return null
        const isOpen = q ? true : (open[g.name] ?? gi === 0)
        return (
          <section key={g.name} style={{border: '1px solid var(--card-border-color, #ddd)', borderRadius: 3}}>
            <button
              type="button"
              onClick={() => setOpen({...open, [g.name]: !isOpen})}
              aria-expanded={isOpen}
              style={{width: '100%', textAlign: 'left', font: 'inherit', fontWeight: 600, fontSize: 14, padding: '10px 12px', background: 'transparent', border: 0, cursor: 'pointer', color: 'var(--card-fg-color, #111)'}}
            >
              {isOpen ? '▾' : '▸'} {g.title.replace(/^\d+\.\s*/, `Section ${gi + 1}: `)}
              <span style={{...muted, marginLeft: 8}}>{rows.length} texts</span>
            </button>
            {isOpen ? (
              <div style={{display: 'flex', flexDirection: 'column', gap: 14, padding: '4px 12px 14px'}}>
                {rows.map((e) => {
                  const current = byKey.get(e.key)?.[lang] ?? ''
                  const fallback = lang === 'en' ? e.en : byKey.get(e.key)?.en || e.en
                  const long = e.en.length > 70
                  return (
                    <label key={e.key} style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                      {lang !== 'en' ? <span style={muted}>EN: {fallback}</span> : null}
                      {long ? (
                        <textarea
                          rows={Math.min(6, Math.ceil(e.en.length / 70) + 1)}
                          value={current}
                          readOnly={readOnly}
                          placeholder={lang === 'en' ? e.en : ''}
                          onChange={(ev) => write(e.key, ev.currentTarget.value)}
                          style={box}
                        />
                      ) : (
                        <input
                          type="text"
                          value={current}
                          readOnly={readOnly}
                          placeholder={lang === 'en' ? e.en : ''}
                          onChange={(ev) => write(e.key, ev.currentTarget.value)}
                          style={{...box, resize: undefined}}
                        />
                      )}
                    </label>
                  )
                })}
              </div>
            ) : null}
          </section>
        )
      })}
    </div>
  )
}
