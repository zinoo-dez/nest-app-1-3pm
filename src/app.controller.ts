import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

// http => request , response
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get("/")
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/home')
  getHome(): string | number {
    return 200;
  }

  @Get('/about')
  getAbout(): string {
    return "about";
  }

  @Get('/user-list')
  getUserList(): string[] {
    return ["one", "two", "three", "four", "five"];
  }

  @Get('/obj')
  getObj(): object {
    return { id: 1, name: "one" };
  }

}
