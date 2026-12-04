import type { AgeRange } from '@/data/party'

export type GuestInput = {
  id: string
  fullName: string
  ageRange: AgeRange | ''
}

export type GuestPayload = {
  fullName: string
  ageRange: AgeRange
}

export type RsvpPayload = {
  responsibleName?: string
  guests: GuestPayload[]
}
