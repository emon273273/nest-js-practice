import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello()  {
    return {
      hello:"hello my name is emon "
    }
  }
}
