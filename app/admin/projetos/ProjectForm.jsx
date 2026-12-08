'use client'

import { useActionState, useState } from 'react'
import Link from 'next/link'
import ProjectImage from '@/components/ProjectImage'
import { getBrowserClient } from '@/lib/supabase/browser'
import { extrasSubcategories } from '@/lib/site'
import { slugify } from '@/lib/slug'
import { saveProject } from '../actions'

const CATEGORIES = [
  { value: 'identidade-visual', label: 'Identidade visual' },
  { value: 'social-media', label: 'Social media' },
  { value: 'desenvolvimento', label: 'Desenvolvimento' },
  { value: 'extras', label: 'Extras' },
]

const input = 'w-full rounded-xl border border-gray-300 bg-white px-3 py-2 focus-visible:border-primary-purple focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-purple/25'
const label = 'flex flex-col gap-1 text-sm font-semibold'

const empty = {
  title: '',
  slug: '',
  category: 'identidade-visual',
  subcategory: '',
  summary: '',
  description: '',
  cover_url: '',
  logo_url: '',
  gallery: [],
  videos: [],
  links: [],
  coming_soon: false,
  published: true,
  sort_order: 0,
}

// Envia o arquivo direto do navegador para o Supabase Storage (bucket
// "portfolio"). O RLS do Storage só aceita se a conta for admin.
async function upload(file, folder) {
  const supabase = getBrowserClient()
  const ext = file.name.split('.').pop()?.toLowerCase() || 'bin'
  const base = slugify(file.name.replace(/\.[^.]+$/, '')) || 'arquivo'
  const path = `${folder}/${Date.now()}-${base}.${ext}`
  const { error } = await supabase.storage.from('portfolio').upload(path, file, { cacheControl: '31536000', upsert: false })
  if (error) throw error
  return supabase.storage.from('portfolio').getPublicUrl(path).data.publicUrl
}

function FieldError({ message }) {
  return message ? <span className="text-sm font-normal text-red-700">{message}</span> : null
}

function ImageField({ name, title, value, onChange, folder, error, required }) {
  const [busy, setBusy] = useState(false)
  const [uploadError, setUploadError] = useState('')

  async function handleFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true)
    setUploadError('')
    try {
      onChange(await upload(file, folder))
    } catch (err) {
      setUploadError(`Falha no envio: ${err.message}`)
    } finally {
      setBusy(false)
      e.target.value = ''
    }
  }

  return (
    <fieldset className="flex flex-col gap-2 rounded-lg border border-gray-300 p-3">
      <legend className="px-1 text-sm font-semibold">
        {title} {required && <span aria-hidden="true">*</span>}
      </legend>
      <div className="flex items-center gap-3">
        <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded bg-gray-200">
          {value && <ProjectImage src={value} alt="" fill sizes="128px" className="object-cover" />}
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <input type="file" accept="image/*" onChange={handleFile} disabled={busy} className="text-sm" aria-label={`Enviar ${title}`} />
          <input name={name} value={value} onChange={(e) => onChange(e.target.value)} placeholder="ou cole o endereço da imagem" className={`${input} text-xs`} aria-label={`Endereço da ${title}`} />
        </div>
      </div>
      {busy && <span className="text-sm">Enviando…</span>}
      <FieldError message={uploadError || error} />
    </fieldset>
  )
}

export default function ProjectForm({ project }) {
  const [state, action, pending] = useActionState(saveProject, null)
  const [v, setV] = useState(() => ({ ...empty, ...project, subcategory: project?.subcategory ?? '', logo_url: project?.logo_url ?? '' }))
  const [slugTouched, setSlugTouched] = useState(Boolean(project?.slug))
  const [galleryBusy, setGalleryBusy] = useState(false)
  const errors = state?.errors ?? {}

  const set = (key) => (value) => setV((prev) => ({ ...prev, [key]: value }))
  const folder = `${v.category}/${v.slug || slugify(v.title) || 'novo'}`

  async function addGallery(e) {
    const files = [...(e.target.files ?? [])]
    e.target.value = ''
    if (!files.length) return
    setGalleryBusy(true)
    try {
      const urls = []
      for (const file of files) urls.push(await upload(file, `${folder}/galeria`))
      setV((prev) => ({ ...prev, gallery: [...prev.gallery, ...urls] }))
    } catch (err) {
      alert(`Falha no envio: ${err.message}`)
    } finally {
      setGalleryBusy(false)
    }
  }

  function moveGallery(i, dir) {
    setV((prev) => {
      const g = [...prev.gallery]
      const j = i + dir
      if (j < 0 || j >= g.length) return prev
      ;[g[i], g[j]] = [g[j], g[i]]
      return { ...prev, gallery: g }
    })
  }

  return (
    <form action={action} className="flex flex-col gap-5">
      {project?.id && <input type="hidden" name="id" value={project.id} />}
      <input type="hidden" name="gallery" value={v.gallery.join('\n')} />
      <input type="hidden" name="links" value={JSON.stringify(v.links)} />

      {errors.form && <p role="alert" className="rounded-lg bg-red-100 p-3 text-red-900">{errors.form}</p>}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Título *
          <input
            name="title"
            value={v.title}
            required
            maxLength={120}
            onChange={(e) => {
              const title = e.target.value
              setV((prev) => ({ ...prev, title, slug: slugTouched ? prev.slug : slugify(title) }))
            }}
            className={input}
          />
          <FieldError message={errors.title} />
        </label>
        <label className={label}>
          Identificador (slug)
          <div className="flex items-center gap-1 text-sm font-normal text-gray-600">
            <input
              name="slug"
              value={v.slug}
              onChange={(e) => {
                setSlugTouched(true)
                set('slug')(e.target.value)
              }}
              onBlur={() => set('slug')(slugify(v.slug))}
              className={input}
            />
          </div>
          <FieldError message={errors.slug} />
        </label>

        <label className={label}>
          Categoria *
          <select name="category" value={v.category} onChange={(e) => set('category')(e.target.value)} className={input}>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.category} />
        </label>

        {v.category === 'extras' ? (
          <label className={label}>
            Tipo (filtro em Extras)
            <select name="subcategory" value={v.subcategory} onChange={(e) => set('subcategory')(e.target.value)} className={input}>
              <option value="">—</option>
              {extrasSubcategories.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <FieldError message={errors.subcategory} />
          </label>
        ) : (
          <div />
        )}
      </div>

      <label className={label}>
        Resumo (aparece no Google e ao compartilhar; até 160 caracteres é o ideal)
        <input name="summary" value={v.summary} maxLength={300} onChange={(e) => set('summary')(e.target.value)} className={input} />
        <span className="text-xs font-normal text-gray-500">{v.summary.length}/160</span>
      </label>

      <label className={label}>
        Descrição
        <textarea name="description" value={v.description} rows={7} onChange={(e) => set('description')(e.target.value)} className={input} />
        <span className="text-xs font-normal text-gray-500">Use **palavra** para negrito e uma linha em branco para separar parágrafos.</span>
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <ImageField
          name="cover_url"
          title={v.category === 'social-media' ? 'Logo do cliente (capa)' : 'Imagem de capa'}
          value={v.cover_url}
          onChange={set('cover_url')}
          folder={folder}
          error={errors.cover_url}
          required
        />
        <ImageField name="logo_url" title="Logo (opcional, aparece no topo do modal)" value={v.logo_url} onChange={set('logo_url')} folder={folder} error={errors.logo_url} />
      </div>

      <fieldset className="flex flex-col gap-3 rounded-lg border border-gray-300 p-3">
        <legend className="px-1 text-sm font-semibold">Galeria {v.category === 'social-media' && '(posts do carrossel)'}</legend>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {v.gallery.map((src, i) => (
            <li key={src} className="flex flex-col gap-1">
              <div className="relative aspect-square overflow-hidden rounded bg-gray-200">
                <ProjectImage src={src} alt="" fill sizes="150px" className="object-cover" />
              </div>
              <div className="flex justify-between text-xs">
                <button type="button" onClick={() => moveGallery(i, -1)} aria-label="Mover para a esquerda" className="rounded border px-2">←</button>
                <button type="button" onClick={() => setV((p) => ({ ...p, gallery: p.gallery.filter((_, k) => k !== i) }))} className="rounded border border-red-300 px-2 text-red-700">
                  remover
                </button>
                <button type="button" onClick={() => moveGallery(i, 1)} aria-label="Mover para a direita" className="rounded border px-2">→</button>
              </div>
            </li>
          ))}
        </ul>
        <input type="file" accept="image/*" multiple onChange={addGallery} disabled={galleryBusy} className="text-sm" aria-label="Adicionar imagens à galeria" />
        {galleryBusy && <span className="text-sm">Enviando…</span>}
        <FieldError message={errors.gallery} />
      </fieldset>

      <label className={label}>
        Vídeos (um por linha: link do YouTube ou de um arquivo .mp4)
        <textarea name="videos" value={v.videos.join('\n')} rows={3} onChange={(e) => set('videos')(e.target.value.split('\n'))} className={input} />
        <FieldError message={errors.videos} />
      </label>

      <fieldset className="flex flex-col gap-2 rounded-lg border border-gray-300 p-3">
        <legend className="px-1 text-sm font-semibold">Botões de link</legend>
        {v.links.map((link, i) => (
          <div key={i} className="flex flex-wrap gap-2">
            <input
              value={link.label}
              placeholder="Texto (ex.: Veja o repositório)"
              onChange={(e) => setV((p) => ({ ...p, links: p.links.map((l, k) => (k === i ? { ...l, label: e.target.value } : l)) }))}
              className={`${input} flex-1`}
              aria-label={`Texto do link ${i + 1}`}
            />
            <input
              value={link.url}
              type="url"
              placeholder="https://..."
              onChange={(e) => setV((p) => ({ ...p, links: p.links.map((l, k) => (k === i ? { ...l, url: e.target.value } : l)) }))}
              className={`${input} flex-[2]`}
              aria-label={`Endereço do link ${i + 1}`}
            />
            <button type="button" onClick={() => setV((p) => ({ ...p, links: p.links.filter((_, k) => k !== i) }))} className="rounded-lg border border-red-300 px-3 text-red-700">
              remover
            </button>
          </div>
        ))}
        <button type="button" onClick={() => setV((p) => ({ ...p, links: [...p.links, { label: '', url: '' }] }))} className="self-start rounded-full border px-3 py-1 text-sm hover:bg-gray-100">
          + adicionar link
        </button>
        <FieldError message={errors.links} />
      </fieldset>

      <div className="flex flex-wrap items-end gap-6">
        <label className={label}>
          Ordem na página
          <input name="sort_order" type="number" value={v.sort_order} onChange={(e) => set('sort_order')(e.target.value)} className={`${input} w-28`} />
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input name="published" type="checkbox" checked={v.published} onChange={(e) => set('published')(e.target.checked)} className="size-4" />
          Publicado (desmarque para salvar como rascunho)
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input name="coming_soon" type="checkbox" checked={v.coming_soon} onChange={(e) => set('coming_soon')(e.target.checked)} className="size-4" />
          Em breve (mostra a capa com &quot;a página ainda não está pronta&quot;)
        </label>
      </div>

      <div className="flex gap-3">
        <button type="submit" disabled={pending || galleryBusy} className="rounded-full bg-primary-purple px-6 py-2 font-bold text-primary-blue transition-colors hover:bg-primary-purple-dark hover:text-white disabled:opacity-60">
          {pending ? 'Salvando…' : 'Salvar'}
        </button>
        <Link href="/admin" className="rounded-full border px-6 py-2 hover:bg-gray-100">
          Cancelar
        </Link>
      </div>
    </form>
  )
}
