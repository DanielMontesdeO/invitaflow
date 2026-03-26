export const version = '0.0.0'

export interface Invite {
  id: string
  coupleName: string
  eventDate: string
  templateId: string
}

export interface RSVP {
  id: string
  inviteId: string
  guestName: string
  status: 'pending' | 'confirmed' | 'declined'
  whatsapp: boolean
  message?: string
}
