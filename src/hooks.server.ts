import { type Handle } from '@sveltejs/kit'
import { auth } from '$lib/server/auth'
import { prisma } from '$lib/server/db'
import { sequence } from '@sveltejs/kit/hooks'
import { svelteKitHandler } from 'better-auth/svelte-kit'
import { building } from '$app/environment'

const handleAuth: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({
		headers: event.request.headers
	})
	if (session) {
		event.locals.session = session.session
		event.locals.user = session.user

		if (event.route.id?.startsWith('/(ordId)') && !session.session.orgId) {
			const member = await prisma.member.findFirst({
				where: { contact: { user: { id: session.user.id } } }
			})
			if (member?.orgId) {
				await auth.api.updateSession({
					headers: event.request.headers,
					body: { orgId: member.orgId }
				})
				event.locals.session.orgId = member.orgId
			}
		}
	}
	return svelteKitHandler({ event, resolve, auth, building })
}

export const handle: Handle = sequence(handleAuth)
