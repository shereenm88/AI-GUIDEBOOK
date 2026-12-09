/* ALL SITE CONTENT LIVES HERE.
   To add a release: copy a block inside "releases", paste it at the TOP, edit it. Newest first.
   level: "Beginner" | "Intermediate" | "Advanced"
   tools: any of "Copilot","Claude","Gemini","ChatGPT" or "Any" ("Any" shows under every tool)
   tags: free text, e.g. "Email","Meetings","HR","Finance" (new tags appear in the filter bar automatically)
   id: unique, no spaces. */
window.SITE = {
  intro: "Plain-language AI prompts and learning notes for busy professionals. Copy one, paste it into your favorite tool, and get a little time back.",
  trust: "Why trust this? Every prompt is tested before it is published, and I explain what it is for. Views are my own.",
  bonus: {
    title: "Subscribers get more",
    text: "All prompts stay free and open. Subscribers also get an extra monthly bonus pack of prompts and early access to each new release. (Edit this text in content.js.)"
  },
  startHere: ["email-friendly", "recap-bullets", "email-voice"],

  releases: [
    {
      title: "AI for meetings: recaps and action items in two minutes",
      description: "Turn messy meeting notes into a clean recap and a clear to-do list.",
      linkedin: "https://www.linkedin.com/newsletters/YOUR-NEWSLETTER-ID/",
      prompts: [
        { id: "recap-bullets", title: "Five-bullet meeting recap", level: "Beginner", tools: ["Any"], tags: ["Meetings", "Productivity"],
          text: "Here are my raw notes from a meeting:\n\n[paste notes]\n\nSummarize them in exactly 5 bullets: decisions made, open questions, and key numbers. Use plain language." },
        { id: "action-table", title: "Action items table with owners", level: "Intermediate", tools: ["Copilot", "Claude"], tags: ["Meetings", "Executives"],
          text: "From the transcript below, make a table of action items with columns: Task, Owner, Due date, Priority.\nIf an owner or date is missing, write \"Needs confirmation\" instead of guessing.\n\n[paste transcript]" }
      ]
    },
    {
      title: "Stop sounding like a robot: using AI for email tone",
      description: "Three prompts to make AI-drafted emails sound like a real, kind human.",
      linkedin: "https://www.linkedin.com/newsletters/YOUR-NEWSLETTER-ID/",
      prompts: [
        { id: "email-friendly", title: "Rewrite this email to sound warm and clear", level: "Beginner", tools: ["Any"], tags: ["Email", "Beginner"],
          text: "Rewrite the email below so it sounds warm, clear, and professional. Keep it under 120 words and keep my main point.\n\n[paste email]" },
        { id: "email-voice", title: "Match my writing voice", level: "Intermediate", tools: ["Claude", "ChatGPT", "Gemini"], tags: ["Email", "Executives"],
          text: "Here are two emails I wrote, so you can learn my voice:\n\n[sample 1]\n\n[sample 2]\n\nNow draft a reply to the message below in the same voice. Avoid buzzwords and exclamation marks.\n\n[paste message]" },
        { id: "tone-ladder", title: "The tone ladder: three versions", level: "Advanced", tools: ["Any"], tags: ["Email", "Executives"],
          text: "Write my message below three ways: (1) warm and casual, (2) neutral and professional, (3) firm but polite.\nAfter each version, add one line on when to use it.\n\n[paste message]" }
      ]
    }
  ],

  notes: [
    { title: "Be specific about the job, not the tool", source: "Sample: Harvard AI course", tags: ["Beginner", "Productivity"],
      text: "Good prompts name the task, the audience, and the format you want. Vague requests get vague answers." }
  ],

  finds: [
    { title: "Sample tool or repo name", tags: ["Productivity"],
      what: "A one-line description of what it is.",
      how: "How you used it in your real work.",
      verdict: "Your honest take: who should try it and who can skip it." }
  ]
};
