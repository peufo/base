import { prisma, getInvitations, getUserBasic } from '$lib/server/db'
import { permission } from '$lib/server/permission.js'
import { useFormData } from '$lib/server/useFormData'
import { error } from '@sveltejs/kit'

export const load = async ({ url, locals }) => {
	const { orgId, contactId, user } = await permission.member.basic(locals)
	const userMembers = await prisma.member.findMany({
		where: { contactId },
		include: { org: true }
	})
	const org = userMembers?.find(({ org }) => org.id === orgId)?.org
	if (!org) error(404) // TODO: fallback instead ?

	return {
		org,
		userMembers,
		user: await getUserBasic(user.id),
		invitations: await getInvitations(user.email),
		formDataMember: await useFormData(url, 'form_member', (id) =>
			prisma.member.findUnique({
				where: { id },
				include: { contact: { include: { user: { select: { id: true } } } } }
			})
		)
	}
}
