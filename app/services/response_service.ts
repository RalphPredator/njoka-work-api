import { HttpContext } from '@adonisjs/core/http'

export default class ResponseService {
  /**
   * Réponse de succès
   */
  static success(
    ctx: HttpContext,
    data: any = null,
    message: string = 'Success',
    status: number = 200
  ) {
    return ctx.response.status(status).send({
      status: 'success',
      message,
      data,
    })
  }

  /**
   * Réponse avec pagination
   */
  static paginated(ctx: HttpContext, paginator: any, message: string = 'Success') {
    const json = paginator.toJSON()
    return ctx.response.status(200).send({
      status: 'success',
      message,
      data: json.data,
      meta: json.meta,
    })
  }

  /**
   * Réponse d'erreur
   */
  static error(
    ctx: HttpContext,
    message: string = 'An error occurred',
    status: number = 400,
    errors: any = null
  ) {
    return ctx.response.status(status).send({
      status: 'error',
      message,
      errors, // Détails optionnels (ex: erreurs de validation)
    })
  }

  /**
   * Spécifique aux erreurs de validation (422 Unprocessable Entity)
   */
  static validationError(ctx: HttpContext, errors: any) {
    return ctx.response.status(422).send({
      status: 'error',
      code: 'E_VALIDATION_FAILURE',
      message: 'Certains champs sont invalides',
      errors: errors, // Contiendra les messages par champ
    })
  }
}
