import type { NextApiRequest, NextApiResponse } from 'next'
import { generateConsolidatedPdf } from '@/lib/pdf-consolidated'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  try {
    const { data } = req.body as any
    if (!data) return res.status(400).json({ error: 'Missing data snapshot' })
    const pdf = await generateConsolidatedPdf(data)
    const filename = `nblk-report-${new Date().toISOString().replace(/[:.]/g,'-')}.pdf`
    res.setHeader('Content-Type','application/pdf')
    res.setHeader('Content-Disposition',`attachment; filename="${filename}"`)
    res.send(pdf)
  } catch (e) {
    console.error('Export PDF failed', e)
    res.status(500).json({ error: 'Failed to export PDF' })
  }
}


