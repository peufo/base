import { redirect } from '@sveltejs/kit'
import { formAction } from 'fuma/server'
import z from 'zod'
import { auth } from '$lib/server/auth'
import { prisma } from '$lib/server/db'
import { env } from '$env/dynamic/private'
import type { UserRole } from '@prisma/client'

export const load = async ({ locals, url }) => {
	if (!locals.session) return
	const redirectTo = url.searchParams.get('redirectTo')
	if (redirectTo) redirect(302, redirectTo)
	redirect(302, '/')
}

const shemaLogin = { email: z.email(), password: z.string().min(8) }
const shemaRegister = { ...shemaLogin, firstName: z.string().min(2), lastName: z.string().min(2) }

async function getRole(email: string): Promise<UserRole> {
	const isFirstUser = !(await prisma.user.findFirst())
	if (isFirstUser) return 'root'
	const isAdminUser = env['ADMIN_USERS']?.split(';').includes(email)
	if (!isAdminUser) return 'basic'
	return 'admin'
}

export const actions = {
	login: formAction(
		shemaLogin,
		async ({ data }) => {
			// const session = await auth.createSession(sessionToken, user.id)
			// TODO: how to set initial orgId
			await auth.api.signInEmail({
				body: {
					...data,
					callbackURL: '/auth/verification-success'
				}
			})
		},
		{ redirectTo: '/' }
	),
	register: formAction(
		shemaRegister,
		async ({ data }) => {
			const { password, email, ...contactData } = data
			const contact = await prisma.contact.create({
				data: { email, ...contactData }
			})

			// TODO: how to set initial orgId
			await auth.api.signUpEmail({
				body: {
					name: contactData.firstName,
					contactId: contact.id,
					role: await getRole(email),
					email,
					password,
					callbackURL: '/auth/verification-success'
				}
			})
		},
		{ redirectTo: '/' }
	),
	logout: async (event) => {
		console.log('logout')
		await auth.api.signOut({
			headers: event.request.headers
		})
		return redirect(302, '/')
	}
}
