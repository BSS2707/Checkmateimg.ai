"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
}

export interface GeneratedImage {
  id: string
  prompt: string
  style: string
  imageUrl: string
  createdAt: Date
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signup: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  generatedImages: GeneratedImage[]
  addGeneratedImage: (image: Omit<GeneratedImage, "id" | "createdAt">) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([])

  useEffect(() => {
    // Check for existing session in localStorage (demo purposes)
    const storedUser = localStorage.getItem("chackmate_user")
    const storedImages = localStorage.getItem("chackmate_images")
    
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    if (storedImages) {
      setGeneratedImages(JSON.parse(storedImages))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Demo authentication - in production, use Supabase/Firebase
    const storedUsers = JSON.parse(localStorage.getItem("chackmate_users") || "[]")
    const foundUser = storedUsers.find((u: { email: string; password: string }) => 
      u.email === email && u.password === password
    )

    if (foundUser) {
      const userData: User = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        createdAt: new Date(foundUser.createdAt),
      }
      setUser(userData)
      localStorage.setItem("chackmate_user", JSON.stringify(userData))
      
      // Load user's images
      const userImages = JSON.parse(localStorage.getItem(`chackmate_images_${foundUser.id}`) || "[]")
      setGeneratedImages(userImages)
      
      return { success: true }
    }
    return { success: false, error: "Invalid email or password" }
  }

  const signup = async (email: string, password: string, name: string): Promise<{ success: boolean; error?: string }> => {
    const storedUsers = JSON.parse(localStorage.getItem("chackmate_users") || "[]")
    
    if (storedUsers.some((u: { email: string }) => u.email === email)) {
      return { success: false, error: "Email already exists" }
    }

    const newUser = {
      id: crypto.randomUUID(),
      email,
      password,
      name,
      createdAt: new Date().toISOString(),
    }

    storedUsers.push(newUser)
    localStorage.setItem("chackmate_users", JSON.stringify(storedUsers))

    const userData: User = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      createdAt: new Date(newUser.createdAt),
    }
    setUser(userData)
    localStorage.setItem("chackmate_user", JSON.stringify(userData))
    setGeneratedImages([])
    
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    setGeneratedImages([])
    localStorage.removeItem("chackmate_user")
    localStorage.removeItem("chackmate_images")
  }

  const addGeneratedImage = (image: Omit<GeneratedImage, "id" | "createdAt">) => {
    if (!user) return

    const newImage: GeneratedImage = {
      ...image,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    }

    const updatedImages = [newImage, ...generatedImages]
    setGeneratedImages(updatedImages)
    localStorage.setItem(`chackmate_images_${user.id}`, JSON.stringify(updatedImages))
    localStorage.setItem("chackmate_images", JSON.stringify(updatedImages))
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, generatedImages, addGeneratedImage }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
