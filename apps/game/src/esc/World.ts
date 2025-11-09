import { createWorld, addEntity } from "bitecs";

// create the ECS world
export const world = createWorld();

// create the first entity
export const playerEntity = addEntity(world);
