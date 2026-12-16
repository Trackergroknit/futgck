// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { AppController } from './app.controller';

describe('AppController (notification)', () => {
  let controller: AppController;

  beforeEach(() => {
    controller = new AppController();
  });

  it('should return hello greeting', () => {
    expect(controller.getHello()).toBe('Hello World!');
  });
});
