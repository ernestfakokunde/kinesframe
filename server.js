import 'dotenv/config'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
const port = Number(process.env.API_PORT || 3001)
const here = path.dirname(fileURLToPath(import.meta.url))
app.use(express.json({ limit: '20kb' }))

app.post('/api/contact', async (req, res) => {
  const { name, email, business = '', service, budget = '', message } = req.body || {}
  if (![name, email, service, message].every(value => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ error: 'Please complete the required fields and try again.' })
  }
  const portalId = process.env.HUBSPOT_PORTAL_ID
  const formId = process.env.HUBSPOT_FORM_ID
  if (!portalId || !formId) {
    console.error('HubSpot is not configured: set HUBSPOT_PORTAL_ID and HUBSPOT_FORM_ID in .env')
    return res.status(503).json({ error: 'The enquiry form is not connected yet. Please use WhatsApp or email to reach the studio.' })
  }
  const fields = [
    { name: 'firstname', value: name.trim() },
    { name: 'email', value: email.trim() },
    { name: 'company', value: business.trim() },
    { name: 'service_interest', value: service.trim() },
    { name: 'budget', value: budget.trim() },
    { name: 'message', value: message.trim() },
  ]
  try {
    const hubspotResponse = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${encodeURIComponent(portalId)}/${encodeURIComponent(formId)}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields, context: { pageUri: req.get('referer') || '', pageName: 'Kineframes Studio project enquiry' } }),
    })
    if (!hubspotResponse.ok) {
      const details = await hubspotResponse.text()
      console.error('HubSpot submission failed:', hubspotResponse.status, details)
      return res.status(502).json({ error: 'HubSpot could not accept the enquiry. Please try again in a moment.' })
    }
    return res.status(200).json({ ok: true })
  } catch (error) {
    console.error('HubSpot request failed:', error)
    return res.status(502).json({ error: 'We could not reach HubSpot just now. Please try again.' })
  }
})

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(here, 'dist')))
  app.get(/^\/(?!api).*/, (_req, res) => res.sendFile(path.join(here, 'dist', 'index.html')))
}

app.listen(port, () => console.log(`Kineframes API listening on http://localhost:${port}`))
