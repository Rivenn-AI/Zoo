import { Injectable } from '@nestjs/common';
//============ MODEL DECORETOR
@Injectable()
export class AppService {
  public getHello(): string {
    return 'Hello World!';
  }

  public getDetail(): string {
    return 'It is me cloude!';
  }
}
