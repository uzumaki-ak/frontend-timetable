import { auth } from "@clerk/nextjs/server"
import { prisma } from "./prisma"

export async function getCurrentUser() {
  try {
    const { userId } = await auth()

    if (!userId) {
      return null
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
      include: {
        schools: true,
      },
    })

    return user
  } catch (error) {
    console.error("Error fetching current user:", error)
    return null
  }
}

export async function createUserIfNotExists(clerkId: string, email: string, name?: string) {
  try {
    const existingUser = await prisma.user.findUnique({
      where: { clerkId },
    })

    if (existingUser) {
      return existingUser
    }

    const newUser = await prisma.user.create({
      data: {
        clerkId,
        email,
        name,
      },
      include: {
        schools: true,
      },
    })

    console.log("Created new user:", newUser)
    return newUser
  } catch (error) {
    console.error("Error creating user:", error)
    
    // Try to find user again in case of race condition
    try {
      const existingUser = await prisma.user.findUnique({
        where: { clerkId },
        include: {
          schools: true,
        },
      })
      if (existingUser) {
        return existingUser
      }
    } catch (findError) {
      console.error("Error finding user after creation failed:", findError)
    }
    
    return null
  }
}