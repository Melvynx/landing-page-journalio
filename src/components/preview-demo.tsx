'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const demoFlow = [
  {
    type: 'user',
    message: "Feeling overwhelmed with all the project deadlines this week...",
  },
  {
    type: 'lia',
    question: "What specific deadline is weighing on you most right now?",
  },
  {
    type: 'user',
    answer: "The client presentation on Friday. I'm worried about the design not being polished enough.",
  },
  {
    type: 'lia',
    question: "What would 'polished enough' look like to you?",
  },
  {
    type: 'user',
    answer: "Clean animations, consistent spacing, and no placeholder content.",
  },
  {
    type: 'note',
    title: "Project Pressure",
    content: "Feeling overwhelmed by deadlines, especially Friday's client presentation. Concerned about design polish - specifically animations, spacing, and removing placeholders. Clear vision of what success looks like.",
    tomorrow: "Focus on one design element at a time to avoid overwhelm.",
  },
]

export function PreviewDemo() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const startDemo = () => {
    setCurrentStep(0)
    setIsPlaying(true)

    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= demoFlow.length - 1) {
          clearInterval(timer)
          setIsPlaying(false)
          return prev
        }
        return prev + 1
      })
    }, 2000)
  }

  const resetDemo = () => {
    setCurrentStep(0)
    setIsPlaying(false)
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl mb-4">
            See it in action
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Watch how Lia guides a real journaling session from initial thought to finished note.
          </p>
        </div>

        <Card className="bg-background shadow-lg">
          <CardContent className="p-6">
            <div className="space-y-4 min-h-[300px]">
              {demoFlow.slice(0, currentStep + 1).map((item, index) => (
                <div key={index} className="animate-in slide-in-from-bottom-2 duration-500">
                  {item.type === 'user' && (
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm">
                        You
                      </div>
                      <div className="bg-muted rounded-2xl rounded-tl-none p-3 max-w-lg">
                        <p className="text-sm">
                          {item.message || item.answer}
                        </p>
                      </div>
                    </div>
                  )}

                  {item.type === 'lia' && (
                    <div className="flex items-start space-x-3 justify-end">
                      <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-none p-3 max-w-lg">
                        <p className="text-sm">
                          {item.question}
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                        L
                      </div>
                    </div>
                  )}

                  {item.type === 'note' && (
                    <div className="mt-6 pt-4 border-t">
                      <div className="bg-card border rounded-xl p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-foreground">{item.title}</h4>
                          <span className="text-xs text-muted-foreground">Generated note</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.content}
                        </p>
                        <div className="pt-2 border-t border-border/50">
                          <p className="text-xs text-muted-foreground">
                            <strong>Tomorrow:</strong> {item.tomorrow}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {currentStep < demoFlow.length - 1 && isPlaying && (
                <div className="flex items-center justify-center py-4">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-center mt-6 space-x-4">
              {!isPlaying ? (
                <Button onClick={startDemo} className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Play sample flow
                </Button>
              ) : (
                <Button variant="outline" onClick={resetDemo}>
                  Reset
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}