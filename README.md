# PortalLab Technology Expansion

Independent Minecraft Bedrock companion add-on focused on a large, original Aperture-inspired technology ecosystem. It is designed to coexist with the main PortalLab pack and does not assume access to or modify the main add-on.

## Design goals
- Original devices and systems; no copied mod assets or proprietary code.
- Interconnected power, logic, transport, portal, laser, gravity, security and laboratory systems.
- Lightweight behavior for Android: bounded particle emission, event-driven interactions, no unbounded entity scans or permanent per-tick world scans.
- Target Bedrock version: 26.62; runtime compatibility must be verified in-game.

## Planned systems
1. Power network: generator, capacitor, cable, splitter, switch, meter and emergency supply.
2. Laser network: thin beam emitter, mirrors, prisms, receivers, gates, sensors and hazards.
3. Portal systems: portalable panels, stabilizer, surface scanner and portal control console.
4. Gravity and movement: lift platform, directional field, excursion funnel, faith plate and gel surfaces.
5. Automation: pressure plate, timer, logic gate, relay, sequencer and programmable controller.
6. Transport: pneumatic tube nodes, cargo capsule, conveyor and item routing.
7. Security: energy barrier, turret mount, camera, alarm and access controller.
8. Laboratory: test chamber controller, observation terminal, diagnostic display and modular doors.

## Repository structure
- `behavior_pack/`: blocks, items, entities, scripts and BP manifest.
- `resource_pack/`: block/item/entity visuals, particles, textures and RP manifest.
- `tools/`: packaging and validation workflow.
- `.github/workflows/`: build a `.mcaddon` artifact from repository sources.

## Status
Repository setup. Runtime testing in Minecraft Bedrock is still required; JSON validation and packaging do not prove in-game compatibility.
