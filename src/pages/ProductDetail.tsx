// src/pages/ProductDetail.tsx
import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LanguageContext } from '../App';
import { getProductById, PRICES_TBD } from '../data/productsData';
import { useCart } from '../context/CartContext';
import '../styles/ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { lang } = useContext(LanguageContext);
  const { addToCart } = useCart();

  const product = getProductById(id || '');

  if (!product) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <h2>{lang === 'en' ? 'Product not found' : 'Produit introuvable'}</h2>
        <button onClick={() => navigate('/boutique/templates')} className="ai-btn ai-btn--primary" style={{ marginTop: '2rem', alignSelf: 'center' }}>
          {lang === 'en' ? 'Back to shop' : 'Retour à la boutique'}
        </button>
      </div>
    );
  }

  const title = lang === 'en' ? product.titleEn : product.title;
  const longDesc = lang === 'en' ? product.longDescEn : product.longDesc;
  const features = lang === 'en' ? product.featuresEn : product.features;

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: title,
      price: product.price,
      image: product.image,
      type: product.type,
    });
    alert(lang === 'en' ? 'Added to cart!' : 'Ajouté au panier !');
  };

  const badgeLabel =
    product.badge === 'BLENDER'
      ? lang === 'en'
        ? 'Blender Add-on'
        : 'Addon Blender'
      : product.type === 'template'
        ? 'Template UE5'
        : product.type === 'asset'
          ? lang === 'en'
            ? '3D Asset'
            : 'Asset 3D'
          : lang === 'en'
            ? 'Training'
            : 'Formation';

  return (
    <div className="page-container">
      <button
        onClick={() => navigate('/boutique/templates')}
        className="ai-link-arrow"
        style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', alignSelf: 'flex-start', padding: 0 }}
      >
        ← {lang === 'en' ? 'Back to shop' : 'Retour à la boutique'}
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', alignItems: 'start' }}>
        <div className="ai-card" style={{ padding: '1.5rem', gap: '1.25rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <span className={`ai-tag ${product.badge === 'BLENDER' ? 'ai-tag--blender' : 'ai-tag--accent'}`}>
              {badgeLabel}
            </span>
            {product.version && <span className="ai-tag">v{product.version}</span>}
            {product.license && <span className="ai-tag">{product.license}</span>}
          </div>

          <div
            style={{
              width: '100%',
              aspectRatio: '16 / 10',
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border)',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src={product.cover || product.image}
              alt={title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: product.cover ? 'cover' : 'contain',
                padding: product.cover ? 0 : '1.5rem',
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 'auto' }}>
            <span className="ai-meta" style={{ color: 'var(--text-muted)' }}>
              {lang === 'en' ? 'Price' : 'Tarif'}
            </span>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>
              {product.isFree ? (
                <span className="price-tag price-free" style={{ fontSize: '2rem' }}>FREE</span>
              ) : PRICES_TBD ? (
                <span className="price-tag price-tbd" style={{ fontSize: '2rem' }} title="To be determined">TBD</span>
              ) : (
                <span className="price-tag" style={{ fontSize: '2rem' }}>{product.price.toFixed(2).replace('.', ',')} €</span>
              )}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
          <h1 style={{ marginBottom: 0 }}>{title}</h1>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.75, margin: 0 }}>
            {longDesc}
          </p>

          {product.isFree ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.5rem' }}>
              {product.blenderUrl && (
                <a
                  href={product.blenderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ai-btn ai-btn--primary"
                  style={{ width: '100%' }}
                >
                  {lang === 'en' ? 'View on Blender Extensions ↗' : 'Voir sur Blender Extensions ↗'}
                </a>
              )}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
                {product.downloadUrl && (
                  <a
                    href={product.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ai-btn"
                  >
                    {lang === 'en' ? 'Download Blender 4.2+ (.zip)' : 'Télécharger Blender 4.2+ (.zip)'}
                  </a>
                )}
                {product.downloadUrlLegacy && (
                  <a
                    href={product.downloadUrlLegacy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ai-btn"
                  >
                    {lang === 'en' ? 'Download Blender 4.0–4.1 (.zip)' : 'Télécharger Blender 4.0–4.1 (.zip)'}
                  </a>
                )}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {product.githubUrl && (
                  <a
                    href={product.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ai-btn ai-btn--small"
                    style={{ flex: '1 1 160px' }}
                  >
                    GitHub ↗
                  </a>
                )}
                {product.kofiUrl && (
                  <a
                    href={product.kofiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ai-btn ai-btn--small"
                    style={{ flex: '1 1 160px' }}
                  >
                    {lang === 'en' ? 'Support on Ko-fi ↗' : 'Soutenir sur Ko-fi ↗'}
                  </a>
                )}
              </div>
            </div>
          ) : (
            <>
              <button
                onClick={handleAddToCart}
                disabled={PRICES_TBD}
                className="ai-btn ai-btn--primary"
                style={{ width: '100%', marginTop: '0.5rem' }}
              >
                {PRICES_TBD
                  ? lang === 'en'
                    ? 'Coming soon'
                    : 'Bientôt en vente'
                  : lang === 'en'
                    ? 'Add to Cart'
                    : 'Ajouter au panier'}
              </button>

              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                {lang === 'en' ? 'Secure payment via Stripe' : 'Paiement sécurisé via Stripe'}
              </div>
            </>
          )}

          {product.videoUrl && (
            <a href={product.videoUrl} target="_blank" rel="noopener noreferrer" className="ai-btn" style={{ width: '100%' }}>
              ▶ {lang === 'en' ? 'Watch Demo' : 'Voir la démo'}
            </a>
          )}
        </div>
      </div>

      <div className="ai-card" style={{ padding: '2rem', gap: '1.25rem' }}>
        <h2 className="ai-section-title" style={{ marginBottom: 0 }}>
          {lang === 'en' ? "What's included" : 'Ce qui est inclus'}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          {product.featuresTbd ? (
            <span className="price-tag price-tbd" style={{ fontSize: '1.4rem' }} title="To be determined">TBD</span>
          ) : (
            features.map((feature, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'var(--text-secondary)' }}>
                <div style={{ color: 'var(--accent)', fontWeight: 700 }}>—</div>
                <div>{feature}</div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="ai-card" style={{ padding: '2rem', gap: '1.25rem' }}>
        <h2 className="ai-section-title" style={{ marginBottom: 0 }}>
          {lang === 'en' ? 'Technical specs' : 'Spécifications techniques'}
        </h2>

        <div style={{ display: 'grid', gap: '1rem' }}>
          <div>
            <strong style={{ color: 'var(--accent)' }}>
              {lang === 'en' ? 'Download size:' : 'Taille du téléchargement :'}
            </strong>{' '}
            {product.downloadSize}
          </div>

          <div>
            <strong style={{ color: 'var(--accent)' }}>
              {lang === 'en' ? 'Compatibility:' : 'Compatibilité :'}
            </strong>
            <div style={{ marginTop: '0.65rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {product.compatibility.map((comp, i) => (
                <span key={i} className="ai-tag ai-tag--accent">
                  {comp}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
