import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { productsApi, ordersApi, uploadApi, categoriesApi } from '../../services/api'

/* ─── Shared styles ───────────────────────────────────────────────────── */
const th = {
  padding: '.7rem 1rem', background: 'var(--cream2)',
  fontFamily: 'var(--ff-sans)', fontSize: '.68rem', letterSpacing: '.12em',
  textTransform: 'uppercase', color: 'var(--muted)',
  borderBottom: '1px solid var(--border-d)', textAlign: 'left', fontWeight: 500,
}
const td = {
  padding: '.75rem 1rem',
  borderBottom: '1px solid var(--border)',
  fontSize: '.8rem', color: 'var(--bark)',
  fontFamily: 'var(--ff-sans)',
}

/* ─── Product form ────────────────────────────────────────────────────── */
const EMPTY_FORM = {
  name: '', tag: '', price: '', badge: '', badge_class: 'badge-g',
  cat: 'kurta-sets', ph: 'ph1', desc: '', sizes: 'XS,S,M,L,XL', stock: '100',
  image_url: '', fabric_info: '', care_info: '',
  subcategory: '', styles: '', color: '',
}

// CATS is now dynamic — passed as prop from AdminDashboard which fetches from API
const FALLBACK_CATS = ['kurta-sets','sarees','heritage-edit','accessories','new-arrivals','classic-cuts','modern-cuts','block-printed','hand-painted','fusion-chanderi','embroidery']
const PHS  = ['ph1','ph2','ph3','ph4','ph5','ph6','ph7','ph8']

function ProductForm({ initial, onSave, onCancel, availableCats = FALLBACK_CATS }) {
  const [form, setForm]       = useState(initial || EMPTY_FORM)
  const [shades, setShades]   = useState(
    initial?.shades?.map(s => `${s.n}:${s.c}`).join('\n') || ''
  )
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState('')
  const [imagePreview, setImagePreview] = useState(initial?.image_url || '')
  const [uploading, setUploading] = useState(false)

  function set(k) { return e => setForm(f => ({ ...f, [k]: e.target.value })) }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const { url } = await uploadApi.uploadImage(file)
      setForm(f => ({ ...f, image_url: url }))
      setImagePreview(url)
    } catch (err) {
      setError('Image upload failed: ' + err.message)
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      const shadesArr = shades.trim()
        ? shades.trim().split('\n').map(line => {
            const [n, c] = line.split(':')
            return { n: n?.trim() || 'Default', c: c?.trim() || '#cccccc' }
          })
        : []

      const payload = {
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock, 10),
        shades: shadesArr,
        sizes: form.sizes.split(',').map(s => s.trim()).filter(Boolean),
        styles: form.styles ? form.styles.split(',').map(s => s.trim()).filter(Boolean) : [],
        subcategory: form.subcategory || null,
        color: form.color || null,
        image_url: form.image_url || null,
        fabric_info: form.fabric_info || null,
        care_info: form.care_info || null,
      }

      await onSave(payload)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const inp = {
    width: '100%', padding: '.6rem .9rem',
    border: '1px solid var(--border-d)', borderRadius: 'var(--r)',
    fontFamily: 'var(--ff-sans)', fontSize: '.82rem',
    color: 'var(--bark)', background: 'var(--cream)',
    boxSizing: 'border-box',
  }

  const row = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }

  const labelStyle = { fontSize: '.72rem', color: 'var(--muted)', letterSpacing: '.1em', display: 'block', marginBottom: '.35rem' }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {error && (
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 'var(--r)', padding: '.6rem .9rem', fontSize: '.78rem', color: '#991b1b' }}>
          {error}
        </div>
      )}

      {/* Image upload */}
      <div>
        <label style={labelStyle}>PRODUCT IMAGE</label>
        <div style={{
          border: '2px dashed var(--border-d)', borderRadius: 'var(--r)',
          padding: '1.5rem', textAlign: 'center', background: 'var(--cream)',
          cursor: 'pointer', position: 'relative',
        }}>
          {imagePreview ? (
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <img
                src={imagePreview.startsWith('http') ? imagePreview : `http://localhost:4000${imagePreview}`}
                alt="preview"
                style={{ maxHeight: 160, maxWidth: '100%', objectFit: 'contain', borderRadius: 4 }}
              />
              <button type="button"
                onClick={() => { setImagePreview(''); setForm(f => ({ ...f, image_url: '' })) }}
                style={{ position: 'absolute', top: -8, right: -8, background: '#dc2626', color: '#fff', border: 'none', borderRadius: '50%', width: 22, height: 22, cursor: 'pointer', fontSize: '.7rem' }}>
                ✕
              </button>
            </div>
          ) : (
            <div style={{ color: 'var(--muted)', fontSize: '.8rem' }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" style={{ margin: '0 auto .8rem', display: 'block' }}>
                <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
              {uploading ? 'Uploading…' : 'Click or drag to upload image (JPEG, PNG, WebP — max 8MB)'}
            </div>
          )}
          <input
            type="file" accept="image/*"
            onChange={handleImageUpload}
            disabled={uploading}
            style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%', height: '100%' }}
          />
        </div>
      </div>

      <div style={row}>
        <div>
          <label style={labelStyle}>PRODUCT NAME *</label>
          <input style={inp} value={form.name} onChange={set('name')} required placeholder="e.g. Rose Silk Kurti" />
        </div>
        <div>
          <label style={labelStyle}>TAG / COLLECTION</label>
          <input style={inp} value={form.tag} onChange={set('tag')} placeholder="e.g. Summer Collection" />
        </div>
      </div>

      <div style={row}>
        <div>
          <label style={labelStyle}>PRICE (₹) *</label>
          <input style={inp} type="number" min="0" value={form.price} onChange={set('price')} required placeholder="5499" />
        </div>
        <div>
          <label style={labelStyle}>STOCK</label>
          <input style={inp} type="number" min="0" value={form.stock} onChange={set('stock')} />
        </div>
      </div>

      <div style={row}>
        <div>
          <label style={labelStyle}>CATEGORY *</label>
          <select style={inp} value={form.cat} onChange={set('cat')}>
            {availableCats.map(c => (
              <option key={typeof c === 'string' ? c : c.key} value={typeof c === 'string' ? c : c.key}>
                {typeof c === 'string' ? c : c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label style={labelStyle}>PLACEHOLDER (image)</label>
          <select style={inp} value={form.ph} onChange={set('ph')}>
            {PHS.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div style={row}>
        <div>
          <label style={labelStyle}>BADGE TEXT</label>
          <input style={inp} value={form.badge} onChange={set('badge')} placeholder="e.g. Sustainable Silk" />
        </div>
        <div>
          <label style={labelStyle}>BADGE STYLE</label>
          <select style={inp} value={form.badge_class} onChange={set('badge_class')}>
            <option value="badge-g">Green</option>
            <option value="badge-r">Rose</option>
          </select>
        </div>
      </div>

      <div>
        <label style={labelStyle}>SIZES (comma-separated)</label>
        <input style={inp} value={form.sizes} onChange={set('sizes')} placeholder="XS,S,M,L,XL or Free Size" />
      </div>

      <div style={row}>
        <div>
          <label style={labelStyle}>SUBCATEGORY <span style={{ color:'var(--light)', fontWeight:400 }}>(e.g. modern-cut)</span></label>
          <input style={inp} value={form.subcategory} onChange={set('subcategory')} placeholder="modern-cut, anarkali, banarasi..." />
        </div>
        <div>
          <label style={labelStyle}>COLOR</label>
          <input style={inp} value={form.color} onChange={set('color')} placeholder="rose, ivory, crimson..." />
        </div>
      </div>
      <div>
        <label style={labelStyle}>STYLE TAGS <span style={{ color:'var(--light)', fontWeight:400 }}>(comma separated)</span></label>
        <input style={inp} value={form.styles} onChange={set('styles')} placeholder="floral, festive, casual, embroidery..." />
      </div>

      <div>
        <label style={labelStyle}>
          SHADES (one per line: Name:#hexcolor)
        </label>
        <textarea
          style={{ ...inp, height: 90, resize: 'vertical' }}
          value={shades}
          onChange={e => setShades(e.target.value)}
          placeholder={"Rose Blush:#E8B4B0\nSage Green:#8FA888"}
        />
      </div>

      <div>
        <label style={labelStyle}>DESCRIPTION</label>
        <textarea
          style={{ ...inp, height: 80, resize: 'vertical' }}
          value={form.desc}
          onChange={set('desc')}
          placeholder="Product description..."
        />
      </div>

      <div>
        <label style={labelStyle}>FABRIC & BREATHABILITY INFO <span style={{ color: 'var(--muted)', fontWeight: 400 }}>(shown in product accordion)</span></label>
        <textarea
          style={{ ...inp, height: 80, resize: 'vertical' }}
          value={form.fabric_info}
          onChange={set('fabric_info')}
          placeholder="e.g. Hand-woven Chanderi silk with 120-thread count..."
        />
      </div>
      <div>
        <label style={labelStyle}>CARE INSTRUCTIONS <span style={{ color: 'var(--muted)', fontWeight: 400 }}>(shown in product accordion)</span></label>
        <textarea
          style={{ ...inp, height: 80, resize: 'vertical' }}
          value={form.care_info}
          onChange={set('care_info')}
          placeholder="e.g. Dry clean recommended. Hand wash in cold water..."
        />
      </div>

      <div style={{ display: 'flex', gap: '.8rem', paddingTop: '.5rem' }}>
        <button
          type="submit"
          disabled={saving}
          style={{
            padding: '.7rem 1.8rem', background: 'var(--rose-bg)', color: '#fff',
            border: 'none', borderRadius: 'var(--r)', cursor: 'pointer',
            fontFamily: 'var(--ff-sans)', fontSize: '.72rem', letterSpacing: '.12em',
            textTransform: 'uppercase', opacity: saving ? .6 : 1,
          }}
        >
          {saving ? 'Saving…' : (initial ? 'Update Product' : 'Add Product')}
        </button>
        <button
          type="button"
          onClick={onCancel}
          style={{
            padding: '.7rem 1.4rem', background: 'none',
            border: '1px solid var(--border-d)', borderRadius: 'var(--r)',
            cursor: 'pointer', fontFamily: 'var(--ff-sans)',
            fontSize: '.72rem', letterSpacing: '.1em', color: 'var(--muted)',
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

/* ─── Categories Manager ──────────────────────────────────────────────── */
const EMPTY_CAT = { key:'', label:'', description:'', image_url:'', ph:'ph1', sort_order:0, filter_field:'cat', filter_value:'' }

function CategoriesManager({ categories, setCategories, toast, uploadApi, categoriesApi }) {
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_CAT)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [imagePreview, setImagePreview] = useState('')
  const [uploading, setUploading] = useState(false)

  const inp = {
    width:'100%', padding:'.6rem .9rem', border:'1px solid var(--border-d)',
    borderRadius:'var(--r)', fontFamily:'var(--ff-sans)', fontSize:'.82rem',
    color:'var(--bark)', background:'var(--cream)', boxSizing:'border-box',
  }
  const labelStyle = { fontSize:'.72rem', color:'var(--muted)', letterSpacing:'.1em', display:'block', marginBottom:'.35rem' }

  function startAdd() { setForm(EMPTY_CAT); setImagePreview(''); setEditing(null); setShowForm(true); setError('') }
  function startEdit(cat) {
    setForm({
      key:cat.key, label:cat.label, description:cat.description||'',
      image_url:cat.image_url||'', ph:cat.ph||'ph1', sort_order:cat.sort_order||0,
      filter_field: cat.filter_field||'cat', filter_value: cat.filter_value||cat.key
    })
    setImagePreview(cat.image_url||'')
    setEditing(cat)
    setShowForm(true)
    setError('')
  }
  function cancelForm() { setShowForm(false); setEditing(null); setError('') }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const { url } = await uploadApi.uploadImage(file)
      setForm(f => ({ ...f, image_url: url }))
      setImagePreview(url)
    } catch (err) { setError('Image upload failed: ' + err.message) }
    finally { setUploading(false) }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(''); setSaving(true)
    try {
      if (editing) {
        const updated = await categoriesApi.update(editing.id, form)
        setCategories(prev => prev.map(c => c.id === updated.id ? updated : c))
        toast?.('Category updated ✓')
      } else {
        const created = await categoriesApi.create(form)
        setCategories(prev => [...prev, created])
        toast?.('Category added ✓')
      }
      cancelForm()
    } catch (err) { setError(err.message) }
    finally { setSaving(false) }
  }

  async function handleToggle(cat) {
    const updated = await categoriesApi.update(cat.id, { active: !cat.active })
    setCategories(prev => prev.map(c => c.id === updated.id ? updated : c))
    toast?.(`Category ${updated.active ? 'shown' : 'hidden'}`)
  }

  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

  return (
    <div>
      {!showForm && (
        <div style={{ marginBottom:'1.5rem' }}>
          <button onClick={startAdd} style={{ padding:'.7rem 1.6rem', background:'var(--rose-bg)', color:'#fff', border:'none', borderRadius:'var(--r)', cursor:'pointer', fontFamily:'var(--ff-sans)', fontSize:'.72rem', letterSpacing:'.12em', textTransform:'uppercase' }}>
            + Add Category
          </button>
        </div>
      )}

      {showForm && (
        <div style={{ background:'var(--cream)', border:'1px solid var(--border-d)', borderRadius:'var(--r)', padding:'1.8rem', marginBottom:'2rem' }}>
          <h3 style={{ fontFamily:'var(--ff-serif)', fontSize:'1.1rem', fontWeight:400, color:'var(--bark)', marginBottom:'1.4rem' }}>
            {editing ? 'Edit Category' : 'Add Category'}
          </h3>
          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
            {error && <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:'var(--r)', padding:'.6rem .9rem', fontSize:'.78rem', color:'#991b1b' }}>{error}</div>}

            {/* Image upload */}
            <div>
              <label style={labelStyle}>CATEGORY IMAGE</label>
              <div style={{ border:'2px dashed var(--border-d)', borderRadius:'var(--r)', padding:'1.2rem', textAlign:'center', background:'var(--cream)', cursor:'pointer', position:'relative', maxWidth:240 }}>
                {imagePreview ? (
                  <div style={{ position:'relative', display:'inline-block' }}>
                    <img src={imagePreview.startsWith('http') ? imagePreview : `${API_BASE}${imagePreview}`} alt="preview" style={{ maxHeight:120, maxWidth:'100%', objectFit:'contain', borderRadius:4 }} />
                    <button type="button" onClick={() => { setImagePreview(''); setForm(f => ({ ...f, image_url:'' })) }} style={{ position:'absolute', top:-8, right:-8, background:'#dc2626', color:'#fff', border:'none', borderRadius:'50%', width:22, height:22, cursor:'pointer', fontSize:'.7rem' }}>✕</button>
                  </div>
                ) : (
                  <div style={{ color:'var(--muted)', fontSize:'.78rem' }}>{uploading ? 'Uploading…' : 'Click to upload'}</div>
                )}
                <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} style={{ position:'absolute', inset:0, opacity:0, cursor:'pointer', width:'100%', height:'100%' }} />
              </div>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
              <div>
                <label style={labelStyle}>KEY (URL-safe, e.g. classic-cuts) *</label>
                <input style={inp} value={form.key} onChange={e => setForm(f => ({ ...f, key:e.target.value }))} required disabled={!!editing} placeholder="classic-cuts" />
              </div>
              <div>
                <label style={labelStyle}>LABEL *</label>
                <input style={inp} value={form.label} onChange={e => setForm(f => ({ ...f, label:e.target.value }))} required placeholder="Classic Cuts" />
              </div>
            </div>
            <div>
              <label style={labelStyle}>DESCRIPTION</label>
              <input style={inp} value={form.description} onChange={e => setForm(f => ({ ...f, description:e.target.value }))} placeholder="Short tagline for this style" />
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
              <div>
                <label style={labelStyle}>FILTER FIELD <span style={{ color:'var(--light)' }}>(what to query)</span></label>
                <select style={inp} value={form.filter_field} onChange={e => setForm(f => ({ ...f, filter_field:e.target.value }))}>
                  <option value="cat">Main Category (cat)</option>
                  <option value="subcategory">Subcategory</option>
                  <option value="style">Style Tag</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>FILTER VALUE <span style={{ color:'var(--light)' }}>(value to match)</span></label>
                <input style={inp} value={form.filter_value} onChange={e => setForm(f => ({ ...f, filter_value:e.target.value }))}
                  placeholder={form.filter_field === 'cat' ? 'kurta-sets' : form.filter_field === 'subcategory' ? 'modern-cut' : 'floral'} />
              </div>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
              <div>
                <label style={labelStyle}>GRADIENT PLACEHOLDER (if no image)</label>
                <select style={inp} value={form.ph} onChange={e => setForm(f => ({ ...f, ph:e.target.value }))}>
                  {PHS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label style={labelStyle}>SORT ORDER (lower = first)</label>
                <input style={inp} type="number" value={form.sort_order} onChange={e => setForm(f => ({ ...f, sort_order:parseInt(e.target.value)||0 }))} />
              </div>
            </div>

            <div style={{ display:'flex', gap:'.8rem', paddingTop:'.5rem' }}>
              <button type="submit" disabled={saving} style={{ padding:'.7rem 1.8rem', background:'var(--rose-bg)', color:'#fff', border:'none', borderRadius:'var(--r)', cursor:'pointer', fontFamily:'var(--ff-sans)', fontSize:'.72rem', letterSpacing:'.12em', textTransform:'uppercase', opacity:saving?.6:1 }}>
                {saving ? 'Saving…' : (editing ? 'Update' : 'Add Category')}
              </button>
              <button type="button" onClick={cancelForm} style={{ padding:'.7rem 1.4rem', background:'none', border:'1px solid var(--border-d)', borderRadius:'var(--r)', cursor:'pointer', fontFamily:'var(--ff-sans)', fontSize:'.72rem', letterSpacing:'.1em', color:'var(--muted)' }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div style={{ overflowX:'auto' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', background:'var(--cream)', borderRadius:'var(--r)', overflow:'hidden', border:'1px solid var(--border)' }}>
          <thead>
            <tr>
              {['Preview','Key','Label','Description','Filter','Order','Status','Actions'].map(h => (
                <th key={h} style={{ padding:'.7rem 1rem', background:'var(--cream2)', fontFamily:'var(--ff-sans)', fontSize:'.68rem', letterSpacing:'.12em', textTransform:'uppercase', color:'var(--muted)', borderBottom:'1px solid var(--border-d)', textAlign:'left' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {categories.map(cat => (
              <tr key={cat.id} style={{ opacity:cat.active?1:.45 }}>
                <td style={{ padding:'.75rem 1rem', borderBottom:'1px solid var(--border)' }}>
                  {cat.image_url ? (
                    <img src={cat.image_url.startsWith('http')?cat.image_url:`${API_BASE}${cat.image_url}`} alt="" style={{ width:40, height:52, objectFit:'cover', borderRadius:4 }} />
                  ) : (
                    <div className={cat.ph||'ph1'} style={{ width:40, height:52, borderRadius:4 }} />
                  )}
                </td>
                <td style={{ padding:'.75rem 1rem', borderBottom:'1px solid var(--border)', fontSize:'.75rem', fontFamily:'monospace', color:'var(--muted)' }}>{cat.key}</td>
                <td style={{ padding:'.75rem 1rem', borderBottom:'1px solid var(--border)', fontSize:'.82rem', fontWeight:500, color:'var(--bark)' }}>{cat.label}</td>
                <td style={{ padding:'.75rem 1rem', borderBottom:'1px solid var(--border)', fontSize:'.78rem', color:'var(--muted)', maxWidth:200 }}>{cat.description||'—'}</td>
                <td style={{ padding:'.75rem 1rem', borderBottom:'1px solid var(--border)', fontSize:'.72rem', fontFamily:'monospace', color:'var(--muted)' }}>{cat.filter_field} = {cat.filter_value||cat.key}</td>
                <td style={{ padding:'.75rem 1rem', borderBottom:'1px solid var(--border)', fontSize:'.8rem', color:'var(--bark)' }}>{cat.sort_order}</td>
                <td style={{ padding:'.75rem 1rem', borderBottom:'1px solid var(--border)' }}>
                  <span style={{ padding:'.2rem .6rem', borderRadius:20, fontSize:'.65rem', letterSpacing:'.1em', background:cat.active?'#dcfce7':'#fee2e2', color:cat.active?'#166534':'#991b1b' }}>
                    {cat.active?'Visible':'Hidden'}
                  </span>
                </td>
                <td style={{ padding:'.75rem 1rem', borderBottom:'1px solid var(--border)' }}>
                  <div style={{ display:'flex', gap:'.5rem' }}>
                    <button onClick={() => startEdit(cat)} style={{ fontSize:'.68rem', color:'var(--petal)', background:'none', border:'none', cursor:'pointer' }}>Edit</button>
                    <button onClick={() => handleToggle(cat)} style={{ fontSize:'.68rem', color:'var(--muted)', background:'none', border:'none', cursor:'pointer' }}>{cat.active?'Hide':'Show'}</button>
                  </div>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr><td colSpan={8} style={{ padding:'2rem', textAlign:'center', color:'var(--muted)', fontSize:'.82rem' }}>No categories yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ─── Main Dashboard ──────────────────────────────────────────────────── */
export default function AdminDashboard({ onNavigate, toast }) {
  const { isAdmin, loading: authLoading } = useAuth()
  const [tab, setTab]         = useState('products')
  const [products, setProducts] = useState([])
  const [orders, setOrders]   = useState([])
  const [categories, setCategories] = useState([])
  const [loadingData, setLoadingData] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing]  = useState(null) // product being edited

  // All hooks must run before any conditional returns
  useEffect(() => {
    if (!isAdmin) return
    setLoadingData(true)
    Promise.all([
      productsApi.adminAll().catch(() => []),
      ordersApi.all().catch(() => []),
      categoriesApi.adminAll().catch(() => []),
    ]).then(([p, o, c]) => {
      setProducts(p)
      setOrders(o)
      setCategories(c)
    }).finally(() => setLoadingData(false))
  }, [isAdmin])

  // Guard: non-admins see access denied (after hooks)
  if (!authLoading && !isAdmin) {
    return (
      <div style={{ padding: '6rem 2rem', textAlign: 'center', color: 'var(--muted)' }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔒</div>
        <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.4rem', color: 'var(--bark)' }}>Admin access required</div>
        <button className="btn-g" style={{ marginTop: '1.5rem' }} onClick={() => onNavigate('home')}>Go Home</button>
      </div>
    )
  }

  async function handleAddProduct(data) {
    const created = await productsApi.create(data)
    setProducts(prev => [created, ...prev])
    setShowForm(false)
    toast?.('Product added ✓')
  }

  async function handleUpdateProduct(data) {
    const updated = await productsApi.update(editing.id, data)
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p))
    setEditing(null)
    toast?.('Product updated ✓')
  }

  async function handleDelete(id) {
    if (!confirm('Remove this product?')) return
    await productsApi.remove(id)
    setProducts(prev => prev.map(p => p.id === id ? { ...p, active: false } : p))
    toast?.('Product removed')
  }

  async function handleOrderStatus(id, status) {
    await ordersApi.updateStatus(id, status)
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
    toast?.('Order status updated')
  }

  const statusColor = { pending: '#f59e0b', confirmed: '#3b82f6', shipped: '#8b5cf6', delivered: '#22c55e', cancelled: '#ef4444' }

  return (
    <div className="page" style={{ minHeight: '100vh', background: 'var(--warm)' }}>
      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="eyebrow">Admin Panel</div>
          <h1 style={{ fontFamily: 'var(--ff-serif)', fontSize: 'clamp(1.8rem,3vw,2.8rem)', fontWeight: 300, color: 'var(--bark)', marginTop: '.4rem' }}>
            Dashboard
          </h1>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '1.2rem', marginBottom: '2.5rem' }}>
          {[
            { label: 'Total Products', value: products.length },
            { label: 'Active Products', value: products.filter(p => p.active).length },
            { label: 'Total Orders', value: orders.length },
            { label: 'Revenue (₹)', value: orders.reduce((s, o) => s + o.total, 0).toLocaleString('en-IN') },
          ].map(stat => (
            <div key={stat.label} style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: '1.2rem 1.4rem' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--bark)', fontFamily: 'var(--ff-sans)' }}>{stat.value}</div>
              <div style={{ fontSize: '.7rem', color: 'var(--muted)', letterSpacing: '.1em', marginTop: '.25rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-d)', marginBottom: '2rem' }}>
          {['products', 'orders', 'categories'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '.85rem 1.6rem', background: 'none', border: 'none',
                borderBottom: tab === t ? '2px solid var(--petal)' : '2px solid transparent',
                color: tab === t ? 'var(--petal)' : 'var(--muted)',
                fontSize: '.72rem', letterSpacing: '.14em', textTransform: 'uppercase',
                cursor: 'pointer', fontFamily: 'var(--ff-sans)',
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {loadingData ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--muted)', fontFamily: 'var(--ff-serif)', fontStyle: 'italic' }}>
            Loading…
          </div>
        ) : (
          <>
            {/* Products tab */}
            {tab === 'products' && (
              <div>
                {!showForm && !editing && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <button
                      onClick={() => setShowForm(true)}
                      style={{
                        padding: '.7rem 1.6rem', background: 'var(--rose-bg)', color: '#fff',
                        border: 'none', borderRadius: 'var(--r)', cursor: 'pointer',
                        fontFamily: 'var(--ff-sans)', fontSize: '.72rem',
                        letterSpacing: '.12em', textTransform: 'uppercase',
                      }}
                    >
                      + Add Product
                    </button>
                  </div>
                )}

                {(showForm || editing) && (
                  <div style={{
                    background: 'var(--cream)', border: '1px solid var(--border-d)',
                    borderRadius: 'var(--r)', padding: '1.8rem', marginBottom: '2rem',
                  }}>
                    <h3 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.1rem', fontWeight: 400, color: 'var(--bark)', marginBottom: '1.4rem' }}>
                      {editing ? 'Edit Product' : 'Add New Product'}
                    </h3>
                    <ProductForm
                      initial={editing ? {
                        ...editing,
                        sizes: editing.sizes?.join(',') || '',
                        badge_class: editing.badgeClass || 'badge-g',
                        image_url: editing.image_url || '',
                        fabric_info: editing.fabric_info || '',
                        care_info: editing.care_info || '',
                        subcategory: editing.subcategory || '',
                        styles: Array.isArray(editing.styles) ? editing.styles.join(',') : (editing.styles || ''),
                        color: editing.color || '',
                      } : null}
                      onSave={editing ? handleUpdateProduct : handleAddProduct}
                      onCancel={() => { setShowForm(false); setEditing(null) }}
                      availableCats={categories.length ? categories : FALLBACK_CATS}
                    />
                  </div>
                )}

                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', background: 'var(--cream)', borderRadius: 'var(--r)', overflow: 'hidden', border: '1px solid var(--border)' }}>
                    <thead>
                      <tr>
                        {['ID', 'Name', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                          <th key={h} style={th}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(p => (
                        <tr key={p.id} style={{ opacity: p.active ? 1 : .45 }}>
                          <td style={td}>#{p.id}</td>
                          <td style={{ ...td, fontWeight: 500, maxWidth: 200 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '.7rem' }}>
                              {p.image_url ? (
                                <img src={p.image_url.startsWith('http') ? p.image_url : `http://localhost:4000${p.image_url}`}
                                  alt="" style={{ width: 36, height: 48, objectFit: 'cover', borderRadius: 4, flexShrink: 0 }} />
                              ) : (
                                <div className={p.ph} style={{ width: 36, height: 48, borderRadius: 4, flexShrink: 0 }} />
                              )}
                              <span>{p.name}</span>
                            </div>
                          </td>
                          <td style={td}>{p.cat}</td>
                          <td style={td}>₹{Number(p.price).toLocaleString('en-IN')}</td>
                          <td style={td}>{p.stock}</td>
                          <td style={td}>
                            <span style={{
                              padding: '.2rem .6rem', borderRadius: 20,
                              fontSize: '.65rem', letterSpacing: '.1em',
                              background: p.active ? '#dcfce7' : '#fee2e2',
                              color: p.active ? '#166534' : '#991b1b',
                            }}>
                              {p.active ? 'Active' : 'Hidden'}
                            </span>
                          </td>
                          <td style={td}>
                            <div style={{ display: 'flex', gap: '.5rem' }}>
                              <button
                                onClick={() => { setEditing(p); setShowForm(false) }}
                                style={{ fontSize: '.68rem', color: 'var(--petal)', background: 'none', border: 'none', cursor: 'pointer', letterSpacing: '.08em' }}
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(p.id)}
                                style={{ fontSize: '.68rem', color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', letterSpacing: '.08em' }}
                              >
                                Remove
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Orders tab */}
            {tab === 'orders' && (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', background: 'var(--cream)', borderRadius: 'var(--r)', overflow: 'hidden', border: '1px solid var(--border)' }}>
                  <thead>
                    <tr>
                      {['Order ID', 'Date', 'Total', 'Status', 'Update Status'].map(h => (
                        <th key={h} style={th}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length === 0 && (
                      <tr>
                        <td colSpan={5} style={{ ...td, textAlign: 'center', color: 'var(--muted)', padding: '3rem' }}>
                          No orders yet
                        </td>
                      </tr>
                    )}
                    {orders.map(o => (
                      <tr key={o.id}>
                        <td style={{ ...td, fontSize: '.72rem', fontFamily: 'monospace' }}>{o.id.slice(0, 8)}…</td>
                        <td style={td}>{new Date(o.created_at).toLocaleDateString('en-IN')}</td>
                        <td style={td}>₹{Number(o.total).toLocaleString('en-IN')}</td>
                        <td style={td}>
                          <span style={{
                            padding: '.2rem .6rem', borderRadius: 20,
                            fontSize: '.65rem', letterSpacing: '.08em',
                            background: statusColor[o.status] + '22',
                            color: statusColor[o.status] || 'var(--bark)',
                            fontWeight: 600,
                          }}>
                            {o.status}
                          </span>
                        </td>
                        <td style={td}>
                          <select
                            value={o.status}
                            onChange={e => handleOrderStatus(o.id, e.target.value)}
                            style={{
                              fontSize: '.72rem', padding: '.3rem .6rem',
                              border: '1px solid var(--border-d)', borderRadius: 4,
                              fontFamily: 'var(--ff-sans)', cursor: 'pointer',
                            }}
                          >
                            {['pending','confirmed','shipped','delivered','cancelled'].map(s => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Categories tab */}
            {tab === 'categories' && (
              <div>
                <CategoriesManager
                  categories={categories}
                  setCategories={setCategories}
                  toast={toast}
                  uploadApi={uploadApi}
                  categoriesApi={categoriesApi}
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
