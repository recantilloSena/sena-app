import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get("/hello")
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("/hola")
  getHola(): string {
    return this.appService.getHola();
  }

  @Get("/sumar/:a/:b")
  getSumar(@Param('a') a :number, @Param('b') b: number ): number {
    return this.appService.getSumar(a, b);
  }


  @Get("/liquidar/:anno/:mes")
  getLiquidar(@Param('anno') anno :number, @Param('mes') mes: number ): number {
    return this.appService.getLiquidar(anno, mes);
  }
  


}
