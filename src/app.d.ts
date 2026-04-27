// See https://svelte.dev/docs/kit/types#app.d.ts
import type { User, Session, Org, LogType } from '@prisma/client'
import type { LogValueMap } from '$lib/logger'
import type { UserRole, MemberRole } from '$lib/types'
import type { LogData } from '$lib/server/logger'
import type { MemberWithContact } from '$lib/types'

declare global {
	namespace App {
		interface Locals {
			session: null | (Session & { user: User })
		}
		interface PageData {
			org?: Org
			member?: MemberWithContact
		}
		// interface Error {}
		// interface PageState {}
		// interface Platform {}
	}
	namespace PrismaJson {
		type JsonLogData = LogData<LogType>
	}
}

export {}
