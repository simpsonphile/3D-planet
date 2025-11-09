import * as CANNON from "cannon";
export default abstract class BasicBody {
  body: CANNON.Body;

  constructor(body: CANNON.Body) {
    this.body = body;
  }
  update() {}
}
