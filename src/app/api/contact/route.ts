import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { createInquiry } from '@/lib/db'
import { sendInquiryNotification, sendConfirmationEmail } from '@/lib/email'

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  company: z.string().max(100).optional(),
  message: z.string().min(10).max(5000),
  honeypot: z.string().max(0).optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // Spam check
    if (body.honeypot) {
      return NextResponse.json({ success: true })
    }

    const data = schema.parse(body)

    // Save to database
    await createInquiry({
      name: data.name,
      email: data.email,
      company: data.company || null,
      message: data.message,
      status: 'new',
    })

    revalidatePath('/admin')
    revalidatePath('/admin/inquiries')

    // Send emails (non-blocking — don't fail the response if email fails)
    const emailPromises = []

    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      emailPromises.push(
        sendInquiryNotification({
          name: data.name,
          email: data.email,
          company: data.company || '',
          message: data.message,
        }).catch((err) => console.error('Failed to send admin notification:', err))
      )

      emailPromises.push(
        sendConfirmationEmail({
          name: data.name,
          email: data.email,
          company: data.company || '',
          message: data.message,
        }).catch((err) => console.error('Failed to send confirmation email:', err))
      )

      await Promise.allSettled(emailPromises)
    }

    return NextResponse.json({ success: true, message: 'Inquiry received' })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid form data', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Contact form error:', error)
    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
