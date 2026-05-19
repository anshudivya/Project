const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

/**
 * Smart product image — shows real photo if image_url exists, else CSS gradient placeholder.
 * Props: product, style, className, alt
 */
export default function ProductImage({ product, style, className, alt }) {
  const src = product?.image_url
    ? (product.image_url.startsWith('http') ? product.image_url : `${API_BASE}${product.image_url}`)
    : null

  if (src) {
    return (
      <img
        src={src}
        alt={alt || product?.name || 'Product image'}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', ...style }}
        className={className}
      />
    )
  }

  // Fallback to CSS gradient placeholder
  return <div className={`${product?.ph || 'ph1'} ${className || ''}`} style={style} />
}
