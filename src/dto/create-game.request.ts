import { IsIn, IsNotEmpty, IsNumberString, IsString } from 'class-validator';

export default class CreateGameRequest {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumberString()
  @IsNotEmpty()
  price: string;

  @IsNumberString()
  @IsNotEmpty()
  @IsIn(['1', '2', '3', '4', '5'], {
    message: 'Rating must be between 1 and 5',
  })
  rating: string;
}
