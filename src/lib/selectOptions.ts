import {
	mdiGenderFemale,
	mdiGenderMale,
	mdiGenderNonBinary,
	mdiShieldCrownOutline,
	mdiAccountOutline
} from '@mdi/js'
import type { ContactGender, MemberRole } from '@prisma/client'
import type { OptionRecord } from 'fuma'

export const optionsContactGender = {
	female: { label: 'Femme', icon: mdiGenderFemale },
	male: { label: 'Homme', icon: mdiGenderMale },
	other: { label: 'Autre', icon: mdiGenderNonBinary }
} satisfies OptionRecord<ContactGender>

export const optionsMemberRole = {
	admin: { label: 'Administrateur·rice', icon: mdiShieldCrownOutline },
	basic: { label: 'Utilisateur·trice', icon: mdiAccountOutline }
} satisfies OptionRecord<MemberRole>
