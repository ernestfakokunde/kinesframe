import 'dotenv/config'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
const port = Number(process.env.API_PORT || 3001)
const here = path.dirname(fileURLToPath(import.meta.url))
const dist = path.join(here, 'dist')

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(dist))
  app.get(/.*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')))
}

app.listen(port, () => console.log(`Kineframes server listening on http://localhost:${port}`))