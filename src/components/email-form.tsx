'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface EmailFormProps {
  placeholder?: string
  buttonText?: string
  className?: string
}

export function EmailForm({
  placeholder = 'Enter your email',
  buttonText = 'Join the waitlist',
  className = '',
}: EmailFormProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !email.includes('@')) {
      setStatus('error')
      return
    }

    setStatus('loading')

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      if (response.ok) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className={`text-center space-y-2 ${className}`}>
        <div className="text-primary font-medium">
          You&apos;re on the list ✨
        </div>
        <p className="text-sm text-muted-foreground">
          We&apos;ll send your early access invitation soon.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col sm:flex-row gap-3 max-w-md ${className}`}
    >
      <div className="flex-1">
        <Input
          type="email"
          placeholder={placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === 'loading'}
          className={`${
            status === 'error' ? 'border-red-500' : ''
          }`}
        />
        {status === 'error' && (
          <p className="text-red-500 text-sm mt-1">
            Please enter a valid email address
          </p>
        )}
      </div>
      <Button
        type="submit"
        disabled={status === 'loading'}
        className="bg-primary text-primary-foreground hover:bg-primary/90 whitespace-nowrap"
      >
        {status === 'loading' ? 'Joining...' : buttonText}
      </Button>
    </form>
  )
}