import React, { useMemo, useState } from 'react'

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export default function App() {
  const [serviceName, setServiceName] = useState('')
  const [serviceDescription, setServiceDescription] = useState('')
  const [launchedAt, setLaunchedAt] = useState('')
  const [endedAt, setEndedAt] = useState('')
  const [serviceType, setServiceType] = useState('')
  const [managerName, setManagerName] = useState('')
  const [managerComment, setManagerComment] = useState('')

  const [logoFile, setLogoFile] = useState(null)
  const [logoPreview, setLogoPreview] = useState('')
  const [managerFile, setManagerFile] = useState(null)
  const [managerPreview, setManagerPreview] = useState('')

  const [errors, setErrors] = useState({})
  const isDesktop = useMemo(() => true, [])

  function handleLogoChange(event) {
    const file = event.target.files?.[0]
    if (!file) {
      setLogoFile(null)
      setLogoPreview('')
      return
    }
    setLogoFile(file)
    const url = URL.createObjectURL(file)
    setLogoPreview(url)
  }

  function handleManagerFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) {
      setManagerFile(null)
      setManagerPreview('')
      return
    }
    setManagerFile(file)
    const url = URL.createObjectURL(file)
    setManagerPreview(url)
  }

  function validate() {
    const newErrors = {}
    if (!serviceName.trim()) newErrors.serviceName = 'Service name is required.'
    if (!launchedAt) newErrors.launchedAt = 'Launched date/time is required.'
    if (!serviceType) newErrors.serviceType = 'Service type is required.'
    if (!managerName.trim()) newErrors.managerName = "Manager's name is required."

    if (launchedAt && endedAt) {
      const start = new Date(launchedAt)
      const end = new Date(endedAt)
      if (end < start) newErrors.endedAt = 'End date cannot be earlier than launch date.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!validate()) return

    const payload = {
      service: {
        name: serviceName.trim(),
        description: serviceDescription.trim(),
        launchedAtISO: launchedAt ? new Date(launchedAt).toISOString() : null,
        endedAtISO: endedAt ? new Date(endedAt).toISOString() : null,
        type: serviceType || null,
        logoDataUrl: logoFile ? await readFileAsDataUrl(logoFile) : null,
      },
      manager: {
        name: managerName.trim(),
        comment: managerComment.trim(),
        profileDataUrl: managerFile ? await readFileAsDataUrl(managerFile) : null,
      },
    }

    // In a real app, send payload to backend here
    // e.g., await fetch('/api/posts', { method: 'POST', body: JSON.stringify(payload) })
    // For now, just log and confirm
    console.log('Submitted KFTC Disappeared Service Post:', payload)
    alert('Post submitted! Open the console to see the payload object.')
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>KFTC Disappeared Services</h1>
        <p>Create a post describing a discontinued service</p>
      </header>

      <main className="card">
        <form onSubmit={handleSubmit} className="form-grid" noValidate>
          <div className="form-group">
            <label htmlFor="logo">Service logo</label>
            <div className="file-input-with-preview">
              <input
                id="logo"
                name="logo"
                type="file"
                accept="image/*"
                onChange={handleLogoChange}
              />
              {logoPreview ? (
                <img src={logoPreview} alt="Service logo preview" className="image-preview" />
              ) : (
                <div className="image-preview placeholder">No image selected</div>
              )}
              <small className="help-text">PNG, JPG, or SVG. Max ~5MB.</small>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="serviceName">Service name<span className="required">*</span></label>
            <div>
              <input
                id="serviceName"
                name="serviceName"
                type="text"
                placeholder="Enter service name"
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
                required
              />
              {errors.serviceName && <div className="error-text">{errors.serviceName}</div>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="serviceDescription">Service description</label>
            <div>
              <textarea
                id="serviceDescription"
                name="serviceDescription"
                placeholder="Briefly describe the service and why it disappeared"
                value={serviceDescription}
                onChange={(e) => setServiceDescription(e.target.value)}
                rows={4}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="launchedAt">Launched date<span className="required">*</span></label>
            <div>
              <input
                id="launchedAt"
                name="launchedAt"
                type="datetime-local"
                value={launchedAt}
                onChange={(e) => setLaunchedAt(e.target.value)}
                required
              />
              {errors.launchedAt && <div className="error-text">{errors.launchedAt}</div>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="endedAt">End date</label>
            <div>
              <input
                id="endedAt"
                name="endedAt"
                type="datetime-local"
                value={endedAt}
                onChange={(e) => setEndedAt(e.target.value)}
                min={launchedAt || undefined}
              />
              {errors.endedAt && <div className="error-text">{errors.endedAt}</div>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="serviceType">Type<span className="required">*</span></label>
            <div>
              <select
                id="serviceType"
                name="serviceType"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                required
              >
                <option value="" disabled>
                  Select a type
                </option>
                <option value="B2B">B2B</option>
                <option value="B2C">B2C</option>
              </select>
              {errors.serviceType && <div className="error-text">{errors.serviceType}</div>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="managerPhoto">Manager's profile image</label>
            <div className="file-input-with-preview">
              <input
                id="managerPhoto"
                name="managerPhoto"
                type="file"
                accept="image/*"
                onChange={handleManagerFileChange}
              />
              {managerPreview ? (
                <img src={managerPreview} alt="Manager profile preview" className="image-preview round" />
              ) : (
                <div className="image-preview round placeholder">No image</div>
              )}
              <small className="help-text">PNG or JPG recommended. Square images look best.</small>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="managerName">Manager's name<span className="required">*</span></label>
            <div>
              <input
                id="managerName"
                name="managerName"
                type="text"
                placeholder="Enter manager's name"
                value={managerName}
                onChange={(e) => setManagerName(e.target.value)}
                required
              />
              {errors.managerName && <div className="error-text">{errors.managerName}</div>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="managerComment">Manager's comment</label>
            <div>
              <textarea
                id="managerComment"
                name="managerComment"
                placeholder="A short comment about this service (optional)"
                value={managerComment}
                onChange={(e) => setManagerComment(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn primary">Create post</button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setServiceName('')
                setServiceDescription('')
                setLaunchedAt('')
                setEndedAt('')
                setServiceType('')
                setManagerName('')
                setManagerComment('')
                setLogoFile(null)
                setLogoPreview('')
                setManagerFile(null)
                setManagerPreview('')
                setErrors({})
              }}
            >
              Reset
            </button>
          </div>
        </form>
      </main>

      <footer className="app-footer">
        <small>© {new Date().getFullYear()} KFTC</small>
      </footer>
    </div>
  )
}