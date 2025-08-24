import type { NextApiRequest, NextApiResponse } from 'next'
import JSZip from 'jszip'
import { generateConsolidatedPdf } from '@/lib/pdf-consolidated'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  try {
    const { data } = req.body as any
    if (!data) return res.status(400).json({ error: 'Missing data snapshot' })
    const json = JSON.stringify({ meta: { version: '1.0.0', generatedAt: new Date().toISOString() }, ...data }, null, 2)
    const pdf = await generateConsolidatedPdf(data)
    const zip = new JSZip()
    zip.file('backup.json', json)
    zip.file('report.pdf', pdf)
    const buf = await zip.generateAsync({ type: 'nodebuffer' })
    const filename = `nblk-backup-${new Date().toISOString().replace(/[:.]/g,'-')}.zip`
    res.setHeader('Content-Type','application/zip')
    res.setHeader('Content-Disposition',`attachment; filename="${filename}"`)
    res.send(buf)
  } catch (e) {
    console.error('Export ZIP failed', e)
    res.status(500).json({ error: 'Failed to export ZIP' })
  }
}


