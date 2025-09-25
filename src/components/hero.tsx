'use client'

import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="flex flex-col space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
                Daily journaling that guides you—then writes it up for you.
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl max-w-2xl">
                Type one thought. Lia asks up to three smart follow-ups, then crafts a clean
                daily note—saved to your account.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
                Join the waitlist
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8"
              >
                See a 30-sec demo
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl bg-card border shadow-lg p-6 max-w-md mx-auto">
              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm">
                      You
                    </div>
                    <div className="bg-muted rounded-2xl rounded-tl-none p-3 max-w-xs">
                      <p className="text-sm">Had a weird dream about flying...</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 justify-end">
                    <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-none p-3 max-w-xs">
                      <p className="text-sm">How did the flying feel? Were you in control or just floating?</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                      L
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm">
                      You
                    </div>
                    <div className="bg-muted rounded-2xl rounded-tl-none p-3 max-w-xs">
                      <p className="text-sm">I was totally in control, like swimming through air...</p>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="bg-card border rounded-xl p-4 space-y-2">
                    <h4 className="font-medium text-sm">Today's Note</h4>
                    <p className="text-sm text-muted-foreground">
                      <strong>Flying Dream:</strong> Had a vivid dream about flying with complete control,
                      like swimming through air...
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Tomorrow: Explore more dream patterns
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}