import { BaseRole } from "./BaseRole";

export class Harvester extends BaseRole {
  private spawn: StructureSpawn;

  constructor(creep: Creep, spawn: StructureSpawn) {
    super(creep);
    this.spawn = spawn;
  }
  protected work(): void {
    if (this.creep.transfer(this.spawn, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
      this.creep.moveTo(this.spawn, {
        visualizePathStyle: { stroke: "#ffffff" },
      });
    }
  }
}
