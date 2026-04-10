"use client"

import { useState } from "react"
import { MessageCircle, Send, User } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Comment {
  id: string
  name: string
  text: string
  date: string
}

const sampleComments: Record<string, Comment[]> = {
  diwali: [
    {
      id: "1",
      name: "Priya Sharma",
      text: "Diwali is my favorite festival! The whole city lights up and it feels magical. The sweets and family gatherings make it so special.",
      date: "2025-11-05",
    },
    {
      id: "2",
      name: "Alex Chen",
      text: "I visited India during Diwali last year and it was absolutely breathtaking. The fireworks and diyas everywhere - truly unforgettable!",
      date: "2025-11-12",
    },
  ],
  carnival: [
    {
      id: "1",
      name: "Maria Santos",
      text: "Born and raised in Rio - Carnival is in our blood! Nothing compares to the energy of the Sambadrome on parade night.",
      date: "2025-03-10",
    },
  ],
}

export function CommentSection({ festivalId }: { festivalId: string }) {
  const [comments, setComments] = useState<Comment[]>(
    sampleComments[festivalId] || []
  )
  const [name, setName] = useState("")
  const [text, setText] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !text.trim()) return

    const newComment: Comment = {
      id: Date.now().toString(),
      name: name.trim(),
      text: text.trim(),
      date: new Date().toISOString().split("T")[0],
    }
    setComments((prev) => [...prev, newComment])
    setName("")
    setText("")
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <MessageCircle className="h-5 w-5" />
        </div>
        <h2 className="font-serif text-xl font-bold text-foreground">
          Comments ({comments.length})
        </h2>
      </div>

      {/* Existing comments */}
      {comments.length > 0 ? (
        <div className="mb-6 flex flex-col gap-4">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="rounded-xl bg-muted/50 p-4"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <User className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {comment.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{comment.date}</p>
                </div>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {comment.text}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mb-6 text-sm text-muted-foreground">
          No comments yet. Be the first to share your experience!
        </p>
      )}

      {/* Add comment form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
        />
        <textarea
          placeholder="Share your thoughts or experience..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          className="w-full resize-none rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
        />
        <Button
          type="submit"
          disabled={!name.trim() || !text.trim()}
          className="self-end rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          <Send className="mr-2 h-4 w-4" />
          Post Comment
        </Button>
      </form>
    </div>
  )
}
