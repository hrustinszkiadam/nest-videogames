import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Render,
  Res,
} from '@nestjs/common';
import { AppService } from './app.service';
import CreateGameRequest from './dto/create-game.request';
import type { Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/games')
  @Render('games')
  getGames() {
    return { games: this.appService.getGames() };
  }

  @Get('/games/new')
  @Render('new-game')
  newGame() {
    return;
  }

  @Post('/games')
  createGame(
    @Body() createGameRequest: CreateGameRequest,
    @Res() res: Response,
  ) {
    try {
      this.appService.createGame(createGameRequest);
      return res.status(302).redirect('/games');
    } catch (error) {
      if (error instanceof BadRequestException) {
        return res.status(400).render('new-game', {
          errors: [error.message],
        });
      }
      throw error;
    }
  }

  @Delete('/games/delete/:name')
  deleteGame(@Param('name') name: string) {
    return this.appService.deleteGame(name);
  }
}
