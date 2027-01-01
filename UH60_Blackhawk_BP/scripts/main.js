import { world, system, EntityDamageCause } from "@minecraft/server";

const DOOR_SPAWN_EGG_ID = "enderdev:uh60_blackhawk_spawn_egg";

// Rotor spool-up / spool-down visual state per helicopter, keyed by entity id.
const rotorStates = new Map();

function getHeli(entity) {
  return entity && entity.typeId === "enderdev:uh60_blackhawk" ? entity : undefined;
}

// Player sneaks (safely, in a before-event read) while riding -> open/close the
// cabin's sliding side doors. The door position is stored as a variant so the
// animation controller in the resource pack plays the door slide.
world.beforeEvents.playerInteractWithEntity.subscribe((ev) => {
  const heli = getHeli(ev.target);
  if (!heli) return;
  const rider = heli.getComponent("minecraft:riding")?.entityRidingOn;
  if (rider === ev.player) {
    heli.triggerEvent("uh60:toggle_door");
  }
});

// Show a small hud hint and play engine/rotor ambience when a player mounts.
world.afterEvents.entityHitEntity.subscribe((ev) => {
  const heli = getHeli(ev.damagingEntity);
  if (heli) {
    rotorStates.set(heli.id, { lastRotorHit: system.currentTick });
  }
});

// Light damage feedback: hard landings hurt passengers, like a real Blackhawk.
world.afterEvents.entityHurt.subscribe((ev) => {
  const heli = getHeli(ev.hurtEntity);
  if (!heli) return;
  const cause = ev.damageSource?.cause;
  if (cause === EntityDamageCause.fall) {
    const vel = heli.getVelocity();
    const speed = Math.abs(vel.x) + Math.abs(vel.y) + Math.abs(vel.z);
    const riders = heli.getRiders?.() ?? [];
    for (const r of riders) {
      r.applyDamage(Math.min(10, Math.floor(speed * 4)), {
        cause: EntityDamageCause.entityAttack,
        damagingEntity: heli
      });
    }
  }
});

// Periodic ambience: play authentic rotor/engine sounds near the helicopter.
system.runInterval(() => {
  const tick = system.currentTick;
  for (const heli of world.getEntities({ type: "enderdev:uh60_blackhawk" })) {
    if (heli.getRiders().length === 0) continue;
    if ((tick - (rotorStates.get(heli.id)?.lastSound ?? -100)) >= 60) {
      heli.playSound("uh60.rotor_loop");
      rotorStates.set(heli.id, { ...(rotorStates.get(heli.id) ??), lastSound: tick });
    }
  }
}, 20);

// Despawn cleanup
world.afterEvents.entityRemove.subscribe((ev) => {
  if (ev.entity?.typeId === "enderdev:uh60_blackhawk" || ev.typeId === DOOR_SPAWN_EGG_ID) {
    rotorStates.delete(ev.entity?.id ?? ev.typeId);
  }
});
