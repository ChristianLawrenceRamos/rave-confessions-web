import { PrismaClient, Role } from '@prisma/client'
import { initializeConfig } from '../src/lib/config'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')
  
  // Initialize default configuration
  await initializeConfig()
  console.log('✅ Configuration initialized')
  
  // Create admin user if ADMIN_EMAIL is set
  const adminEmail = process.env.ADMIN_EMAIL
  if (adminEmail) {
    const existingAdmin = await prisma.user.findUnique({
      where: { email: adminEmail }
    })
    
    if (!existingAdmin) {
      await prisma.user.create({
        data: {
          email: adminEmail,
          role: Role.ADMIN
        }
      })
      console.log(`✅ Admin user created: ${adminEmail}`)
    } else {
      console.log(`ℹ️  Admin user already exists: ${adminEmail}`)
    }
  }
  
  // Create some sample confessions for testing
  const sampleConfessions = [
    {
      text: "I once went to a rave and spent the entire night dancing with someone who turned out to be a mirror. Still had the best night of my life! 💃",
      votesA: 15,
      votesB: 35,
      totalVotes: 50,
      section: 'RIGHT' as const,
      status: 'LIVE' as const,
      featuredViral: true
    },
    {
      text: "I pretended to know the DJ just to get free drinks. Got caught when they asked me what track I was working on next. Still got the drinks though.",
      votesA: 45,
      votesB: 5,
      totalVotes: 50,
      section: 'LEFT' as const,
      status: 'LIVE' as const,
      featuredContent: true
    },
    {
      text: "I shared my water with a complete stranger at 3 AM and we became best friends for the night. PLUR vibes all around! ✨",
      votesA: 8,
      votesB: 17,
      totalVotes: 25,
      section: 'SWING' as const,
      status: 'LIVE' as const
    },
    {
      text: "Waiting for moderation...",
      votesA: 0,
      votesB: 0,
      totalVotes: 0,
      section: 'SWING' as const,
      status: 'PENDING' as const
    }
  ]
  
  for (const confession of sampleConfessions) {
    const existing = await prisma.confession.findFirst({
      where: { text: confession.text }
    })
    
    if (!existing) {
      await prisma.confession.create({
        data: confession
      })
    }
  }
  
  console.log('✅ Sample confessions created')
  console.log('🎉 Database seed completed!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
