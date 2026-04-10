"use client"

import { useState } from "react"
import { Mail, MapPin, MessageCircle, Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSubmitted(true)
  }

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-12 max-w-3xl">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            Get in Touch
          </span>
          <h1 className="mt-4 font-serif text-4xl font-bold text-foreground lg:text-6xl text-balance">
            Contact Us
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Have a festival to suggest? Want to share your experience? We would love
            to hear from you. Reach out and let&apos;s celebrate together.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          {/* Contact Info */}
          <div className="flex flex-col gap-6 lg:col-span-1">
            {[
              {
                icon: Mail,
                title: "Email",
                detail: "hello@worldfestivals.com",
                description: "Send us an email anytime",
              },
              {
                icon: MapPin,
                title: "Location",
                detail: "Worldwide",
                description: "We cover festivals globally",
              },
              {
                icon: MessageCircle,
                title: "Community",
                detail: "Join discussions",
                description: "Connect with fellow festival enthusiasts",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {item.detail}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card py-20 text-center shadow-sm">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-bold text-foreground">
                  Message Sent!
                </h3>
                <p className="mt-3 max-w-sm text-muted-foreground">
                  Thank you for reaching out. We will get back to you as soon as
                  possible.
                </p>
                <Button
                  onClick={() => {
                    setSubmitted(false)
                    setName("")
                    setEmail("")
                    setSubject("")
                    setMessage("")
                  }}
                  className="mt-6 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-border bg-card p-8 shadow-sm"
              >
                <h2 className="mb-6 font-serif text-2xl font-bold text-foreground">
                  Send a Message
                </h2>
                <div className="flex flex-col gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="Your name"
                        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-medium text-foreground"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Subject
                    </label>
                    <select
                      id="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all cursor-pointer"
                    >
                      <option value="">Select a topic</option>
                      <option value="suggestion">Festival Suggestion</option>
                      <option value="correction">Correction or Update</option>
                      <option value="partnership">Partnership Inquiry</option>
                      <option value="feedback">General Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      placeholder="Tell us about a festival, share your experience, or ask a question..."
                      className="w-full resize-none rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="self-end rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 px-8"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
