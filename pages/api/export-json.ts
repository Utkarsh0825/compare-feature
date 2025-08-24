import type { NextApiRequest, NextApiResponse } from 'next'
import { getDashboardData } from '@/lib/dashboard-tracking'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  try {
    const { data } = req.body as any
    const snapshot = data || getDashboardData()
    const payload = {
      meta: {
        version: '1.0.0',
        generatedAt: new Date().toISOString(),
      },
      ...snapshot,
    }
    const json = JSON.stringify(payload, null, 2)
    const filename = `nblk-backup-${new Date().toISOString().replace(/[:.]/g,'-')}.json`
    res.setHeader('Content-Type','application/json')
    res.setHeader('Content-Disposition',`attachment; filename="${filename}"`)
    res.send(json)
  } catch (e) {
    console.error('Export JSON failed', e)
    res.status(500).json({ error: 'Failed to export JSON' })
  }
}


