import app from '@adonisjs/core/services/app'
import { HttpContext, ExceptionHandler } from '@adonisjs/core/http'

export default class HttpExceptionHandler extends ExceptionHandler {
  /**
   * In debug mode, the exception handler will display verbose errors
   * with pretty printed stack traces.
   */
  protected debug = app.inDev

  /**
   * The method is used for handling errors and returning
   * response to the client
   */
  async handle(error: unknown, ctx: HttpContext) {
    // 1. Gérer les erreurs de validation (ex: VineJS)
    if (error.status === 422) {
      return ctx.response.status(422).send({
        status: 'error',
        message: 'Validation failed',
        errors: error.messages, // Récupère les erreurs détaillées
      })
    }

    // 2. Gérer les ressources non trouvées (FindOrFail)
    if (error.code === 'E_ROW_NOT_FOUND') {
      return ctx.response.status(404).send({
        status: 'error',
        message: 'Ressource inexistante',
      })
    }

    /**
     * 3. Gestion des Erreurs 500 et erreurs inconnues
     */
    const status = error.status || 500
    const message = this.debug ? error.message : 'Une erreur interne est survenue'

    return ctx.response.status(status).send({
      status: 'error',
      message: message,
      // On n'affiche la stack trace que si on est en mode développement (.env NODE_ENV=development)
      stack: this.debug ? error.stack : undefined,
    })
  }

  /**
   * The method is used to report error to the logging service or
   * the third party error monitoring service.
   *
   * @note You should not attempt to send a response from this method.
   */
  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }
}
