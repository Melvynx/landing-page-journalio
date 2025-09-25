import { EmailForm } from './email-form'

export function CTABanner() {
  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
              Make journaling the easiest part of your day.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join hundreds of early users already transforming how they reflect and grow.
              No payment required—just your email for early access.
            </p>
          </div>

          <div className="flex justify-center">
            <EmailForm
              placeholder="Your email address"
              buttonText="Join the waitlist"
              className="w-full max-w-md mx-auto"
            />
          </div>

          <div className="text-xs text-muted-foreground space-y-1">
            <p>Free during early access • No spam, ever • Unsubscribe anytime</p>
            <p>Data export available • Privacy-first design</p>
          </div>
        </div>
      </div>
    </section>
  )
}