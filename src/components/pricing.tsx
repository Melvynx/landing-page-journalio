import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  'Early access invitation',
  'Join founder feedback circle',
  'Export your data anytime',
  'Private beta testing',
  'Direct line to founders',
  'No commitment—cancel anytime',
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-muted/30">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl mb-4">
            Get early access
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Be among the first to experience guided journaling. Help shape the product
            and get lifetime benefits.
          </p>
        </div>

        <div className="flex justify-center">
          <Card className="w-full max-w-md bg-background border-2 border-primary/20 shadow-lg relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
                Founding Plan
              </span>
            </div>

            <CardHeader className="text-center pt-8">
              <CardTitle className="text-2xl font-bold text-foreground">
                Early Access
              </CardTitle>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-foreground">
                  $0
                </div>
                <p className="text-muted-foreground">
                  Free now — join early access
                </p>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <svg
                      className="w-5 h-5 text-primary flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3">
                Join the waitlist
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                No payment required. We&apos;ll reach out when your spot is ready.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">
            What happens next?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="text-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold mx-auto">
                1
              </div>
              <p className="text-sm text-muted-foreground">
                Join the waitlist (no payment)
              </p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold mx-auto">
                2
              </div>
              <p className="text-sm text-muted-foreground">
                Get early access invitation
              </p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold mx-auto">
                3
              </div>
              <p className="text-sm text-muted-foreground">
                Help us build the future of journaling
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}