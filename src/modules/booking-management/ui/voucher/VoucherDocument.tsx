/* eslint-disable @next/next/no-img-element */
import React from 'react';
import type { VoucherData } from '../../presentation/voucher';

function CardBrandBadges({ brands }: { brands: readonly string[] }) {
  return (
    <div className="voucher-card-brands" aria-label="Visa, Mastercard, JCB">
      {brands.includes('visa') && (
        <span className="voucher-card-brand voucher-card-visa">VISA</span>
      )}
      {brands.includes('mastercard') && (
        <span className="voucher-card-brand voucher-card-mastercard">
          <span className="voucher-mastercard-circles" aria-hidden="true">
            <i />
            <i />
          </span>
          Mastercard
        </span>
      )}
      {brands.includes('jcb') && (
        <span className="voucher-card-brand voucher-card-jcb" aria-label="JCB">
          <i>J</i>
          <i>C</i>
          <i>B</i>
        </span>
      )}
    </div>
  );
}

export function VoucherDocument({ data }: { data: VoucherData }) {
  return (
    <article className="voucher-document" lang={data.locale}>
      <header className="voucher-topbar">
        <img
          className="voucher-logo"
          src={data.logoImage}
          alt="TrustGo"
          width="128"
          height="32"
        />
        <div className="voucher-meta">
          {data.meta.map((row) => (
            <p key={row.label}>
              <span>{row.label}</span>
              {row.value}
            </p>
          ))}
        </div>
      </header>

      <div className="voucher-titlerow">
        <div className="voucher-checkin">
          {data.checkin && (
            <>
              <img
                src={data.checkin.qrImage}
                alt={data.checkin.qrAlt}
                width="58"
                height="58"
              />
              <div>
                <strong>{data.checkin.title}</strong>
                <p>{data.checkin.instructions}</p>
                <a href={data.checkin.url} target="_blank" rel="noopener noreferrer">
                  {data.checkin.url.replace('https://', '')}
                </a>
              </div>
            </>
          )}
        </div>
        <div className="voucher-titleblock">
          <h1 className="voucher-title">{data.title}</h1>
          <p className="voucher-present">{data.present}</p>
        </div>
        <div className="voucher-titlerow-spacer" aria-hidden="true" />
      </div>

      <section className="voucher-hero">
        {data.hero.map((cell) => (
          <div key={cell.label} className="voucher-hero-cell">
            <span>{cell.label}</span>
            <strong>{cell.value}</strong>
          </div>
        ))}
      </section>

      <section className="voucher-section">
        <h2>{data.vehicleTitle}</h2>
        <dl className="voucher-vehicle-box">
          {data.vehicleDetails.map((detail) => (
            <div key={detail.label} className={detail.wide ? 'wide' : ''}>
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="voucher-stops">
        {data.stops.map((stop) => (
          <section key={stop.title} className="voucher-stop">
            <h2 className="voucher-stop-title">{stop.title}</h2>
            <div className="voucher-stop-body">
              <h3>{stop.name}</h3>
              <p className="voucher-stop-time">
                <strong>{stop.time}</strong>
                {stop.localTime && <small>{stop.localTime}</small>}
              </p>
              <dl>
                {stop.details.map((detail) => (
                  <div key={detail.label}>
                    <dt>{detail.label}</dt>
                    <dd>
                      {detail.href ? (
                        <a href={detail.href}>{detail.value}</a>
                      ) : (
                        detail.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              {stop.instructions.length > 0 && (
                <div className="voucher-instructions">
                  <h4>{stop.instructionsTitle}</h4>
                  <ul>
                    {stop.instructions.map((line, index) => (
                      <li key={`${index}-${line}`}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        ))}
      </section>

      {data.charges.length > 0 && (
        <section className="voucher-section">
          <h2>{data.chargesTitle}</h2>
          <table className="voucher-charges">
            <tbody>
              {data.charges.map((row) => (
                <tr
                  key={row.label}
                  className={row.emphasis ? `voucher-charge-${row.emphasis}` : undefined}
                >
                  <th>{row.label}</th>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {data.notes.map((note) => (
        <section key={note.id} className={`voucher-section voucher-note voucher-note-${note.id}`}>
          <h2>{note.label}</h2>
          {note.id === 'deposit' && <CardBrandBadges brands={data.cardBrands} />}
          <ul className="voucher-lines">
            {note.lines.map((line, index) => (
              <li
                key={`${index}-${line}`}
                className={
                  note.id === 'cancellation' && note.lines.length >= 4 && index < 4
                    ? `voucher-cancel-line-${index + 1}`
                    : undefined
                }
              >
                {line}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <footer className="voucher-footer">
        <p>{data.disclaimer}</p>
        <a href={data.helpUrl}>
          {data.help}: {data.contactEmail}
        </a>
      </footer>
    </article>
  );
}
