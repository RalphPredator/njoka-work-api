import vine from '@vinejs/vine'

export const storeUserValidator = vine.compile(
  vine.object({
    email: vine.string().trim().email().normalizeEmail().unique({
      table: 'users',
      column: 'email',
    }),
    username: vine.string().trim().minLength(3),
    full_name: vine.string().trim(),
    password: vine.string().trim().minLength(8),
  })
)
