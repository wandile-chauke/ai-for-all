export const generateAIResponse = async (promptData) => {
  const { topic, tone, audience, contentType } = promptData

  // MOCK AI RESPONSE (replace with OpenAI API later)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
`✨ Generated ${contentType}

Topic: ${topic}
Tone: ${tone}
Audience: ${audience}

---

This is a highly optimized AI-generated content example.

The content is structured, engaging, and tailored for the target audience.

You can replace this with OpenAI API for real responses.`
      )
    }, 1200)
  })
}