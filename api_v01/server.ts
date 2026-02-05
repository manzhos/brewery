import http from 'node:http'
import { BreweryController } from './domain/brewery/brewery.controller.js'

const breweryController = new BreweryController()

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url?.startsWith('/api/breweries')) {
    breweryController.getBreweries(req, res)
    return
  }

  res.writeHead(404, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ error: 'Not Found' }))
})

server.listen(3300, () => {
  console.log('🚀 Backend running on http://localhost:3300')
})