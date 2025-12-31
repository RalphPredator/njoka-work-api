import type { HttpContext } from '@adonisjs/core/http'
import { storeUserValidator } from '#validators/auth/store_user'
import User from '#models/user'
import { LoginValidator } from '#validators/auth/login'
import ResponseService from '#services/response_service'

export default class AuthController {
  async register(ctx: HttpContext) {
    const payload = await ctx.request.validateUsing(storeUserValidator)

    await User.create(payload)

    return ResponseService.success(ctx, null, 'Compte crée avec succes', 201)
  }

  async login(ctx: HttpContext) {
    const { email, password } = await ctx.request.validateUsing(LoginValidator)

    try {
      // 1. Vérification des identifiants (Exemple avec OAT / API Tokens)
      const user = await User.verifyCredentials(email, password)
      const token = await User.accessTokens.create(user)

      // 2. Réponse standardisée
      return ResponseService.success(ctx, { token }, 'Connexion réussie')
    } catch (error) {
      // 3. Erreur métier spécifique (identifiants incorrects)
      return ResponseService.error(ctx, 'Identifiants invalides', 401)
    }
  }

  async me(ctx: HttpContext) {
    return ResponseService.success(ctx, ctx.auth?.user)
  }
}
