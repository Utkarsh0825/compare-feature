import ejs from 'ejs'
import puppeteer from 'puppeteer'
import path from 'path'
import type { DashboardData } from '@/lib/dashboard-tracking'

export async function generateConsolidatedPdf(data: DashboardData): Promise<Buffer> {
  const templatePath = path.join(process.cwd(), 'lib', 'consolidated-template.ejs')
  const html = await ejs.renderFile(templatePath, { data })
  const browser = await puppeteer.launch({ headless: 'new' })
  const page = await browser.newPage()
  await page.setContent(html, { waitUntil: 'networkidle0' })
  const pdf = await page.pdf({ format: 'A4', printBackground: true })
  await browser.close()
  return pdf
}




