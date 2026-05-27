import { NextRequest } from 'next/server'
import { prisma } from './prisma'
import { Role } from '@prisma/client'

export interface AuthUser {
  id: string
  email: string
  role: Role
}

export async function getAuthUser(request: NextRequest): Promise<AuthUser | null> {
  // For now, we'll use a simple session approach
  // In production, you'd implement proper JWT or session auth
  const sessionId = request.headers.get('x-session-id')
  
  if (!sessionId) {
    return null
  }
  
  try {
    const user = await prisma.user.findUnique({
      where: { id: sessionId }
    })
    
    if (!user) {
      return null
    }
    
    return {
      id: user.id,
      email: user.email,
      role: user.role
    }
  } catch (error) {
    console.error('Auth error:', error)
    return null
  }
}

export function requireRole(role: Role) {
  return async function(request: NextRequest): Promise<AuthUser> {
    const user = await getAuthUser(request)
    
    if (!user) {
      throw new Error('Authentication required')
    }
    
    const roleHierarchy = {
      USER: 1,
      MODERATOR: 2,
      ADMIN: 3
    }
    
    if (roleHierarchy[user.role] < roleHierarchy[role]) {
      throw new Error(`Insufficient permissions. Required: ${role}`)
    }
    
    return user
  }
}

export function requireModerator() {
  return requireRole('MODERATOR')
}

export function requireAdmin() {
  return requireRole('ADMIN')
}
