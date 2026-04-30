declare module 'swagger-ui-express' {
  import { Request, Response, NextFunction } from 'express';

  interface SwaggerUiOptions {
    swaggerUrl?: string;
    swaggerOptions?: {
      persistAuthorization?: boolean;
      syntaxHighlight?: boolean | object;
      tryItOutEnabled?: boolean;
      supportedSubmitMethods?: string[];
      [key: string]: unknown;
    };
    customCss?: string;
    customCssClasses?: string;
    customSiteTitle?: string;
    customfavIcon?: string;
    oauth?: object;
    preset?: string[];
  }

  function serveStaticFiles(req: Request, res: Response, next: NextFunction): void;

  function setup(swaggerDoc: object, options?: SwaggerUiOptions): (req: Request, res: Response, next: NextFunction) => void;

  export const serve: ReturnType<typeof serveStaticFiles>;
  export { setup };

  export default {
    serve,
    setup,
  };
}