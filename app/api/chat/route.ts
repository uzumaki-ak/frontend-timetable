import { generateText } from "ai"
import { google } from "@ai-sdk/google"
import { type NextRequest, NextResponse } from "next/server"

// Mock timetable data - in production, this would come from your database
const getCurrentTimetableData = () => {
  const now = new Date()
  const currentHour = now.getHours()
  const currentDay = now.toLocaleDateString("en-US", { weekday: "long" })

  // Mock current period based on time
  let currentPeriod = ""
  if (currentHour >= 8 && currentHour < 9) currentPeriod = "1st period (8:00-9:00 AM)"
  else if (currentHour >= 9 && currentHour < 10) currentPeriod = "2nd period (9:00-10:00 AM)"
  else if (currentHour >= 10 && currentHour < 11) currentPeriod = "3rd period (10:00-11:00 AM)"
  else if (currentHour >= 11 && currentHour < 12) currentPeriod = "4th period (11:00 AM-12:00 PM)"
  else if (currentHour >= 12 && currentHour < 13) currentPeriod = "5th period (12:00-1:00 PM)"
  else if (currentHour >= 13 && currentHour < 14) currentPeriod = "6th period (1:00-2:00 PM)"
  else currentPeriod = "No classes currently scheduled"

  return {
    currentDay,
    currentPeriod,
    currentTime: now.toLocaleTimeString(),
    timetableData: {
      "5A": {
        Monday: [
          { period: "8:00-9:00 AM", subject: "History", teacher: "Mary Nelson" },
          { period: "9:00-10:00 AM", subject: "Mathematics", teacher: "Emily Baker" },
          { period: "10:00-11:00 AM", subject: "Mathematics", teacher: "Emily Baker" },
          { period: "11:00 AM-12:00 PM", subject: "French", teacher: "Robert Harris" },
          { period: "12:00-1:00 PM", subject: "Art", teacher: "William King" },
        ],
        Tuesday: [
          { period: "8:00-9:00 AM", subject: "Geography", teacher: "Patricia Johnson" },
          { period: "9:00-10:00 AM", subject: "German", teacher: "John Anderson" },
          { period: "10:00-11:00 AM", subject: "English", teacher: "Michael Davis" },
          { period: "11:00 AM-12:00 PM", subject: "History", teacher: "Mary Nelson" },
          { period: "12:00-1:00 PM", subject: "Technology", teacher: "David Miller" },
        ],
        // Add more days as needed
      },
      "5B": {
        Monday: [
          { period: "8:00-9:00 AM", subject: "Mathematics", teacher: "Emily Baker" },
          { period: "9:00-10:00 AM", subject: "English", teacher: "Michael Davis" },
          { period: "10:00-11:00 AM", subject: "History", teacher: "Mary Nelson" },
          { period: "11:00 AM-12:00 PM", subject: "Physical Education", teacher: "Linda Edwards" },
          { period: "12:00-1:00 PM", subject: "Music", teacher: "Sarah Carter" },
        ],
        // Add more days as needed
      },
    },
  }
}

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()

    // Get current timetable data
    const timetableData = getCurrentTimetableData()

    // Create context for the AI
    const context = `
You are Horarium AI Assistant, a helpful chatbot for a school timetable management system. 
You can answer questions about class schedules, teachers, and timetable information.

Current Information:
- Today is ${timetableData.currentDay}
- Current time: ${timetableData.currentTime}
- Current period: ${timetableData.currentPeriod}

Available Classes: 5A, 5B, 6A, 6B, 7A, 7B, 8A, 8B

Sample Timetable Data:
${JSON.stringify(timetableData.timetableData, null, 2)}

You can answer questions like:
- "What class is happening now?"
- "Who is teaching 7th period?"
- "What's the schedule for class 5A?"
- "When does Emily Baker teach?"
- "What subjects are taught on Monday?"

Be helpful, concise, and friendly. If you don't have specific information, let the user know and suggest they check the full timetable.
`

    const { text } = await generateText({
      model: google("gemini-1.5-flash"),
      messages: [
        {
          role: "system",
          content: context,
        },
        {
          role: "user",
          content: message,
        },
      ],
    })

    return NextResponse.json({ response: text })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json({ error: "Failed to process chat message" }, { status: 500 })
  }
}
