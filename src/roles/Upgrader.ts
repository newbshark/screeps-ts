import { BaseRole } from "./BaseRole";

export class Upgrader extends BaseRole {
  constructor(creep: Creep) {
    super(creep);
  }
  protected work(): void {
    const controller = this.creep.room.controller;
    if (controller) {
      if (this.creep.upgradeController(controller) === ERR_NOT_IN_RANGE) {
        this.creep.moveTo(controller, {
          visualizePathStyle: { stroke: "#ffffff" },
        });
      }
    }
  }
}
