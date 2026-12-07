import { NextRequest } from 'next/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { deleteInquiry, getInquiryById, updateInquiry } from '@/lib/db'
import {
  adminError,
  adminJson,
  isValidUuid,
  requireAdminSession,
} from '@/lib/admin-api'

const patchSchema = z
  .object({
    status: z.enum(['new', 'read', 'replied', 'archived']).optional(),
    notes: z.string().max(5000).nullable().optional(),
  })
  .strict()

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdminSession()
  if (response) return response

  const { id } = await params
  if (!isValidUuid(id)) {
    return adminError('Inquiry not found', 404)
  }

  try {
    const inquiry = await getInquiryById(id)
    if (!inquiry) {
      return adminError('Inquiry not found', 404)
    }

    if (inquiry.status === 'new') {
      await updateInquiry(id, { status: 'read' })
      revalidatePath('/admin')
      revalidatePath('/admin/inquiries')
      return adminJson({
        success: true,
        data: { ...inquiry, status: 'read' },
      })
    }

    return adminJson({ success: true, data: inquiry })
  } catch (error) {
    console.error('Inquiry GET error:', error)
    return adminError('Failed to fetch inquiry', 500)
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdminSession()
  if (response) return response

  const { id } = await params
  if (!isValidUuid(id)) {
    return adminError('Inquiry not found', 404)
  }

  try {
    const body = await req.json()
    const data = patchSchema.parse(body)

    const updated = await updateInquiry(id, data)
    if (!updated) {
      return adminError('Inquiry not found', 404)
    }

    revalidatePath('/admin')
    revalidatePath('/admin/inquiries')
    return adminJson({ success: true, data: updated })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return adminError('Invalid inquiry update data', 400, error.errors)
    }
    console.error('Inquiry PATCH error:', error)
    return adminError('Failed to update inquiry', 500)
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdminSession()
  if (response) return response

  const { id } = await params
  if (!isValidUuid(id)) {
    return adminError('Inquiry not found', 404)
  }

  try {
    const deleted = await deleteInquiry(id)
    if (!deleted) {
      return adminError('Inquiry not found', 404)
    }

    revalidatePath('/admin')
    revalidatePath('/admin/inquiries')
    return adminJson({ success: true })
  } catch (error) {
    console.error('Inquiry DELETE error:', error)
    return adminError('Failed to delete inquiry', 500)
  }
}
