// See https://svelte.dev/docs/kit/types#app.d.ts
import type { User, Session, Org, LogType } from '@prisma/client'
import type { User, Session } from 'better-auth'
import type { LogValueMap } from '$lib/logger'
import type { UserRole, MemberRole } from '$lib/types'
import type { LogData } from '$lib/server/logger'
import type { MemberWithContact } from '$lib/types'

declare global {
	namespace App {
		interface Locals {
			session: null | Nullish<Session>
			user: null | Nullish<User>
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

type Nullish<T> = {
	[K in keyof T as null extends T[K] ? K : never]?: T[K]
} & {
	[K in keyof T as null extends T[K] ? never : K]: T[K]
} extends infer O
	? { [K in keyof O]: O[K] }
	: never
