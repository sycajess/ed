import { useEffect, useState } from 'react'
import { useContent } from '../content/ContentProvider'

function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    const id = window.setTimeout(onDone, 2200)
    return () => window.clearTimeout(id)
  }, [onDone])
  return <div className="admin-toast">{message}</div>
}

export function AdminContact() {
  const { content, setSection } = useContent()
  const [contact, setContact] = useState(content.contactInfo)
  const [toast, setToast] = useState('')

  useEffect(() => {
    setContact(content.contactInfo)
  }, [content.contactInfo])

  function save() {
    const phone = contact.phone.replace(/\s/g, '')
    const whatsapp =
      contact.whatsapp ||
      (phone ? `https://wa.me/${phone.replace(/^\+/, '')}` : content.contactInfo.whatsapp)
    setSection('contactInfo', { ...contact, phone, whatsapp })
    setToast('Contact details saved')
  }

  return (
    <>
      <header className="admin-top">
        <div>
          <p>Reach out</p>
          <h1>Contact & social</h1>
        </div>
        <button type="button" className="admin-btn" onClick={save}>
          Save changes
        </button>
      </header>

      <section className="admin-panel">
        <h2>Contact details</h2>
        <div className="admin-grid-2">
          <label className="admin-field">
            <span>Phone (for tel: links)</span>
            <input
              value={contact.phone}
              onChange={(e) => setContact({ ...contact, phone: e.target.value })}
              placeholder="+233545852194"
            />
          </label>
          <label className="admin-field">
            <span>Phone display</span>
            <input
              value={contact.phoneDisplay}
              onChange={(e) => setContact({ ...contact, phoneDisplay: e.target.value })}
              placeholder="+233 54 585 2194"
            />
          </label>
          <label className="admin-field">
            <span>Email</span>
            <input
              type="email"
              value={contact.email}
              onChange={(e) => setContact({ ...contact, email: e.target.value })}
            />
          </label>
          <label className="admin-field">
            <span>WhatsApp link</span>
            <input
              value={contact.whatsapp}
              onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })}
              placeholder="https://wa.me/233…"
            />
          </label>
          <label className="admin-field" style={{ gridColumn: '1 / -1' }}>
            <span>Instagram URL</span>
            <input
              value={contact.instagram}
              onChange={(e) => setContact({ ...contact, instagram: e.target.value })}
            />
          </label>
        </div>
      </section>

      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </>
  )
}
