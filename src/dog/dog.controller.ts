import { Controller, Get, Param, Query } from '@nestjs/common';
import { DogService } from './dog.service';
import type { Request } from 'express';

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}
  @Get()
  public getHello(): string {
    return this.dogService.getHello();
  }
  //   @Get('greet/:id/')
  //   public introduce(@Req() request: Request): string {
  //     // console.log('params', request.params);
  //     // console.log('params', request.query);
  //     return this.dogService.introduce();
  //   }

  @Get('greet/:id/')
  public introduce(@Param('id') params: string, @Query() query: any): string {
    console.log('id', params);
    console.log('query', query);
    // console.log('params', request.params);
    // console.log('params', request.query);
    return this.dogService.introduce();
  }
}
