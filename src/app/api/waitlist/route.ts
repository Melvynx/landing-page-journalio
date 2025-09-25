import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Mock successful response for now
    // In production, you would:
    // 1. Store the email in a database
    // 2. Add to an email service (like Resend)
    // 3. Send confirmation email

    console.log(`Waitlist signup: ${email}`)

    return NextResponse.json(
      {
        success: true,
        message: 'Successfully joined waitlist',
        email
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Waitlist API error:', error)

    return NextResponse.json(
      { error: 'Failed to join waitlist' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}