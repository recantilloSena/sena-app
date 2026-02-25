import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getLiquidar(anno: number, mes: number): number {
    return 0;
  }

  getSumar(a: number, b: number): number {
    return a + b;
  }


  getHola(): string {
    return 'Hola sena ADSO 13 y 14 2026';
  }


  getHello(): string {
    return 'Hello World!';
  }
}
