'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ShoppingCart, User, Plus, Minus, X } from 'lucide-react';
import css from './product.module.css';

export default function SingleProduct() {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('Medium');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const sizes = [
    { id: 'Small', label: '(Mat)' },
    { id: 'Medium', label: '(Standar)' },
    { id: 'Large', label: '(Premium)' }
  ];

  const price = 13000;
  const total = price * quantity;

  return (
    <div className={css.container}>
      {/* Header */}
      <header className={css.header}>
        <div className={css.logoContainer}>
          <Image
            src="/images/white_logo_transparent_background.png"
            alt="Cremisse Logo"
            width={150}
            height={75}
            style={{ objectFit: 'contain' }}
            priority
          />
        </div>
        <div className={css.headerActions}>
          <ShoppingCart className={css.iconColor} size={28} />
          <User className={css.iconColor} size={28} />
        </div>
      </header>

      {/* Main Product Info */}
      <main className={css.mainContent}>
        <div className={css.productTopInfo}>
          <h1 className="title-elegant fade-in" style={{ fontSize: '3rem', margin: '1rem 0 0.5rem 0' }}>
            Cremisse Single Can
          </h1>
          <p className={css.subtitle}>Delicioso postre de crema</p>
          <div className={css.price}>${price.toLocaleString('es-CO')}</div>
        </div>

        <div className={css.productCenter}>
          {/* Quantity Controls */}
          <div className={css.quantityContainer}>
            <button
              className={css.qtyBtnInc}
              onClick={() => setQuantity(q => q + 1)}>
              <Plus size={16} color="#000" />
            </button>
            <span className={css.qtyValue}>{quantity}</span>
            <button
              className={css.qtyBtnDec}
              onClick={() => setQuantity(q => Math.max(1, q - 1))}>
              <Minus size={16} />
            </button>
          </div>

          <div className={css.imageContainer}>
            <Image
              src="/images/ChatGPT Image 19 abr 2026, 08_41_13 p.m..png"
              alt="Cremisse Postre de Crema"
              width={selectedSize === 'Small' ? 240 : selectedSize === 'Large' ? 360 : 300}
              height={selectedSize === 'Small' ? 320 : selectedSize === 'Large' ? 480 : 400}
              className={css.dynamicImage}
              style={{ objectFit: 'contain', transition: 'all 0.3s ease-out' }}
            />
          </div>
        </div>

        {/* Sizes */}
        <div className={css.sizesRow}>
          {sizes.map((size) => (
            <div
              key={size.id}
              className={`${css.sizeItem} ${selectedSize === size.id ? css.sizeSelected : ''}`}
              onClick={() => setSelectedSize(size.id)}
            >
              <div className={css.sizeIcon}>
                <Image src="/images/acbb72da-d84d-4fe6-abd0-e3ff74d7736c.png" alt="Can Icon" width={24} height={32} />
              </div>
              <div className={css.sizeTitle}>{size.id}</div>
              <div className={css.sizeLabel}>{size.label}</div>
              {selectedSize === size.id && <div className={css.underline}></div>}
            </div>
          ))}
        </div>
      </main>

      {/* Bottom Sheet Details */}
      <section className={css.bottomSheet}>
        <div className={css.dragIndicator}></div>
        <h2 className={css.bottomTitle}>Detalles del Postre</h2>
        <p className={css.bottomDesc}>
          Nuestro postre de crema oscuro con capas crujientes de granola premium, bañado en almíbar de frutos rojos, diseñado para despertar tus sentidos en cada cucharada.
        </p>

        {/* Progress indicators - cosmetic for Figma */}
        <div className={css.progressIndicators}>
          <div className={`${css.dot} ${css.activeDot}`}></div>
          <div className={css.dot}></div>
          <div className={css.dot}></div>
        </div>

        <button className={css.checkoutButton} onClick={() => setIsCheckoutOpen(true)}>
          <span className={css.checkoutLeft}>{quantity} Elementos seleccionados</span>
          <span className={css.checkoutRight}>
            ${total.toLocaleString('es-CO')} cop
            <span className={css.nequiBadge}>
              <Image src="/images/nequi-seeklogo.png" alt="Nequi" width={50} height={15} style={{ objectFit: 'contain' }} />
            </span>
          </span>
        </button>
      </section>

      {/* Checkout Modal Overlay */}
      {isCheckoutOpen && (
        <div className={css.modalOverlay}>
          <div className={css.modalContent}>
            <button className={css.closeModal} onClick={() => setIsCheckoutOpen(false)}>
              <X size={24} color="#000" />
            </button>

            {orderSuccess ? (
              <div className={css.successView}>
                <h3 className="title-elegant" style={{ fontSize: '2rem' }}>¡Pedido Confirmado!</h3>
                <p>Hemos recibido tus datos.</p>
                <p style={{ marginTop: '1rem' }}>
                  Por favor haz la transferencia a nuestro Nequi:
                  <br /><strong style={{ fontSize: '1.2rem' }}>300 000 0000</strong>
                </p>
                <p style={{ fontSize: '0.8rem', marginTop: '1rem' }}>
                  Un administrador verificará el pago y despachará tu postre.
                </p>
                <button className={css.primaryButton} onClick={() => { setIsCheckoutOpen(false); setOrderSuccess(false); }}>
                  Cerrar
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setIsSubmitting(true);
                  setTimeout(() => { setIsSubmitting(false); setOrderSuccess(true); }, 1500);
                }}
                className={css.checkoutForm}
              >
                <h3 className={css.modalTitle}>Finalizar Pedido</h3>
                <p style={{ marginBottom: '1rem', color: '#666' }}>Por Nequi el total será <strong>${total.toLocaleString('es-CO')}</strong></p>

                <div className={css.formGroup}>
                  <label>Dirección de Envío / Detalles</label>
                  <textarea
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className={css.inputField}
                    rows={3}
                    placeholder="Ej: Calle 123 #45-67, Edificio... Apto..."
                  />
                </div>

                <button type="submit" disabled={isSubmitting} className={css.primaryButton}>
                  {isSubmitting ? 'Procesando...' : 'Confirmar Pedido'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
