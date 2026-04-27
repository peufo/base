import { env } from '$env/dynamic/private'
import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { prisma } from './db'
import { sveltekitCookies } from 'better-auth/svelte-kit'
import { getRequestEvent } from '$app/server'

export const auth = betterAuth({
	secret: env.BETTER_AUTH_SECRET,
	baseURL: env.BETTER_AUTH_URL,
	database: prismaAdapter(prisma, {
		provider: 'mysql'
	}),
	plugins: [sveltekitCookies(getRequestEvent)],
	emailAndPassword: {
		enabled: true
	},
	user: {
		additionalFields: {
			role: {
				type: ['root', 'admin', 'basic'],
				required: true
			},
			contactId: {
				type: 'string',
				required: true,
				unique: true
			}
		}
	},
	session: {
		additionalFields: {
			orgId: {
				type: 'string'
			}
		}
	}
})

// export async function createSession(token: string, userId: number) {
// 	const sessionId = encodeHexLowerCase(sha256(new TextEncoder().encode(token)))

// 	// TODO: select the prefered org instead the first ?
// 	const member = await prisma.member.findFirst({ where: { contact: { user: { id: userId } } } })
// 	const orgId = member?.orgId
// 	const session = await prisma.session.create({
// 		data: {
// 			id: sessionId,
// 			userId,
// 			expiresAt: new Date(Date.now() + DAY_IN_MS * 30),
// 			orgId
// 		}
// 	})

// 	return session
// }
