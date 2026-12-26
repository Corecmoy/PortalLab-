import { system } from "@minecraft/server";
const safeParticle=(d,id,p)=>{try{d.spawnParticle(id,p)}catch{}};
const push=(e,v)=>{try{if(e&&e.isValid)e.applyImpulse(v)}catch{}};
system.beforeEvents.startup.subscribe((ev)=>{
 const r=ev.blockComponentRegistry;
 r.registerCustomComponent("portaltech:laser_emitter",{onTick(e){const b=e.block,d=b.dimension,o=b.location;for(let i=1;i<=8;i++){const p={x:o.x+i+0.5,y:o.y+0.55,z:o.z+0.5};let h;try{h=d.getBlock({x:o.x+i,y:o.y,z:o.z})}catch{}if(h&&h.typeId==="portaltech:laser_receiver"){safeParticle(d,"minecraft:happy_villager_particle",p);break}if(h&&h.typeId!=="minecraft:air"&&h.typeId!=="minecraft:cave_air")break;safeParticle(d,"minecraft:endrod",p)}}});
 r.registerCustomComponent("portaltech:receiver",{onPlayerInteract(e){const p=e.block.location;safeParticle(e.block.dimension,"minecraft:happy_villager_particle",{x:p.x+0.5,y:p.y+0.7,z:p.z+0.5})}});
 r.registerCustomComponent("portaltech:faith_plate",{onStepOn(e){push(e.entity,{x:0,y:0.9,z:1.35})}});
 r.registerCustomComponent("portaltech:repulsion_gel",{onStepOn(e){push(e.entity,{x:0,y:0.85,z:0})}});
 r.registerCustomComponent("portaltech:propulsion_gel",{onStepOn(e){let d={x:0,y:0,z:1};try{d=e.entity.getViewDirection()}catch{}push(e.entity,{x:d.x*0.9,y:0.25,z:d.z*0.9})}});
 r.registerCustomComponent("portaltech:excursion_funnel",{onTick(e){const p=e.block.location;safeParticle(e.block.dimension,"minecraft:endrod",{x:p.x+0.5,y:p.y+0.8,z:p.z+0.5})},onStepOn(e){push(e.entity,{x:0,y:0.45,z:0})}});
 r.registerCustomComponent("portaltech:pneumatic_pad",{onStepOn(e){push(e.entity,{x:0,y:0.25,z:1})}});
 r.registerCustomComponent("portaltech:energy_barrier",{onStepOn(e){let d={x:0,y:0,z:-1};try{d=e.entity.getViewDirection()}catch{}push(e.entity,{x:-d.x*0.7,y:0.1,z:-d.z*0.7})}});
 r.registerCustomComponent("portaltech:pressure_sensor",{onStepOn(e){const p=e.block.location;safeParticle(e.block.dimension,"minecraft:redstone_particle",{x:p.x+0.5,y:p.y+0.65,z:p.z+0.5})}});
 r.registerCustomComponent("portaltech:terminal",{onPlayerInteract(e){const p=e.block.location;safeParticle(e.block.dimension,"minecraft:totem_particle",{x:p.x+0.5,y:p.y+1,z:p.z+0.5})}});
 r.registerCustomComponent("portaltech:power_core",{onTick(e){const p=e.block.location;safeParticle(e.block.dimension,"minecraft:electric_spark_particle",{x:p.x+0.5,y:p.y+1,z:p.z+0.5})}});
});
