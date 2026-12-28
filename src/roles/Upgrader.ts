export class Upgrader {
    private creep: Creep;

    constructor(creep: Creep) {
        this.creep = creep;
    }
    run(): void {
        const controller = this.creep.room.controller;
        if (this.creep.store.getFreeCapacity() > 0) {
            const source = this.creep.pos.findClosestByPath(FIND_SOURCES);
            if (source) {
                if (this.creep.harvest(source) === ERR_NOT_IN_RANGE) {
                    this.creep.moveTo(source, {
                        visualizePathStyle: { stroke: "#ffaa00" },
                    });
                }
            }
        } else {
            if (controller) {
                if (this.creep.upgradeController(controller) === ERR_NOT_IN_RANGE) {
                    this.creep.moveTo(controller, {
                        visualizePathStyle: { stroke: "#ffffff" },
                    });
                }
            }
        }
    }
}

