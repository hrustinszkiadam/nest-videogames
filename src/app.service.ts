import { BadRequestException, Injectable } from '@nestjs/common';
import CreateGameRequest from './dto/create-game.request';

@Injectable()
export class AppService {
  private games: Game[] = [
    {
      name: 'Elder Quest',
      price: 59.99,
      rating: 5,
    },
    {
      name: 'Cyber Arena',
      price: 39.99,
      rating: 4,
    },
    {
      name: 'Pixel Adventure',
      price: 19.99,
      rating: 3,
    },
    {
      name: 'Racing Thunder',
      price: 49.99,
      rating: 4,
    },
    {
      name: 'Mystic Lands',
      price: 29.99,
      rating: 2,
    },
    {
      name: 'Galaxy Raiders',
      price: 69.99,
      rating: 5,
    },
    {
      name: 'Zombie Escape',
      price: 24.99,
      rating: 3,
    },
    {
      name: 'Battlefront Siege',
      price: 59.49,
      rating: 4,
    },
    {
      name: 'Farm Life Simulator',
      price: 14.99,
      rating: 2,
    },
    {
      name: 'Dragon’s Wrath',
      price: 44.99,
      rating: 5,
    },
  ];

  private checkDuplicate(name: string): boolean {
    return this.games.some((game) => game.name === name);
  }

  getGames(): Game[] {
    return this.games;
  }

  createGame(game: CreateGameRequest): Game {
    if (this.checkDuplicate(game.name)) {
      throw new BadRequestException('Game with this name already exists');
    }
    const newGame: Game = {
      name: game.name,
      price: Number(game.price),
      rating: Number(game.rating) as GameRating,
    };
    this.games.push(newGame);

    return newGame;
  }

  deleteGame(name: string): { deleted: boolean } {
    const initialLength = this.games.length;
    this.games = this.games.filter((game) => game.name !== name);
    return { deleted: this.games.length < initialLength };
  }
}
