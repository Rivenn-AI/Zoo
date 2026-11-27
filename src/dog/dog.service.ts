import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'wow-wow';
  }
  public introduce(): string {
    return 'my name is Rex';
  }
  modifyDetail(): string {
    return 'Succesfully Modified';
  }
}
