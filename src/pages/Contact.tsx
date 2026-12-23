import { useState } from 'react'
import { Label, Ph } from '../components/ui'
import { company, contact, mailLink, mapsQuery, services, waLink } from '../data'

export default function Contact() {
  const [form, setForm] = useState({
    nama: '',
    email: '',
    telepon: '',
    kebutuhan: services[0].title,
    pesan: '',
  })

  const set = (key: keyof typeof form) => (value: string) => setForm((prev) => ({ ...prev, [key]: value }))

  const message = [
    `Nama: ${form.nama}`,
    `Email: ${form.email}`,
    `Telepon: ${form.telepon}`,
    `Kebutuhan: ${form.kebutuhan}`,
    '',
    form.pesan,
  ].join('\n')

  return (
    <>
      <section className="sec contact">
        <div className="wrap grid">
          <div>
            <Label>Kontak kami</Label>
            <h2>Mari saling mengenal.</h2>
            <ul>
              <li>
                <small>Nama perusahaan</small>
                {company.name}
              </li>
              <li>
                <small>Alamat kantor</small>
                <Ph>{contact.address}</Ph>
              </li>
              <li>
                <small>Email</small>
                <Ph>{contact.email}</Ph>
              </li>
              <li>
                <small>Telepon</small>
                <Ph>{contact.phone}</Ph>
              </li>
              <li>
                <small>WhatsApp</small>
                <Ph>{contact.whatsapp}</Ph>
              </li>
              <li>
                <small>Jam operasional</small>
                <Ph>{contact.hours}</Ph>
              </li>
            </ul>
            <Label>Media sosial</Label>
            <div className="social">
              {contact.social.map((item) =>
                item.url ? (
                  <a className="chip" href={item.url} key={item.label} target="_blank" rel="noreferrer">
                    {item.label}
                  </a>
                ) : (
                  <span className="chip off" key={item.label}>
                    <Ph>{`[tautan ${item.label}]`}</Ph>
                  </span>
                ),
              )}
            </div>
          </div>

          <div>
            <Label>Formulir konsultasi</Label>
            <form
              className="form"
              onSubmit={(e) => {
                e.preventDefault()
                window.location.href = waLink(message)
              }}
            >
              <div className="field">
                <label htmlFor="nama">Nama</label>
                <input
                  id="nama"
                  value={form.nama}
                  onChange={(e) => set('nama')(e.target.value)}
                  placeholder="Nama lengkap"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => set('email')(e.target.value)}
                  placeholder="nama@email.com"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="telepon">Telepon / WhatsApp</label>
                <input
                  id="telepon"
                  value={form.telepon}
                  onChange={(e) => set('telepon')(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                />
              </div>
              <div className="field">
                <label htmlFor="kebutuhan">Kebutuhan</label>
                <select id="kebutuhan" value={form.kebutuhan} onChange={(e) => set('kebutuhan')(e.target.value)}>
                  {services.map((service) => (
                    <option key={service.slug}>{service.title}</option>
                  ))}
                  <option>Lainnya</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="pesan">Pesan</label>
                <textarea
                  id="pesan"
                  rows={5}
                  value={form.pesan}
                  onChange={(e) => set('pesan')(e.target.value)}
                  placeholder="Ceritakan kebutuhan atau pertanyaan Anda"
                  required
                />
              </div>
              <div className="btns">
                <button className="btn b1" type="submit">
                  Kirim via WhatsApp
                </button>
                <a className="btn b2" href={mailLink(`Konsultasi: ${form.kebutuhan}`, message)}>
                  Kirim via email
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="sec map-sec">
        <div className="wrap">
          <Label>Lokasi kantor</Label>
          <div className="map">
            <iframe
              title="Peta lokasi kantor"
              src={`https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  )
}
