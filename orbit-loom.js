import {OrbitSwitch} from "./orbit-switch/index.js";
import {VectorSelector} from "./vector-selector/index.js";
import {OrbitMeter} from "./orbit-meter/index.js";
import {BeaconDisclosure} from "./beacon-disclosure/index.js";
import {TetherTabs} from "./tether-tabs/index.js";
import {ThreadNotice} from "./thread-notice/index.js";
export {OrbitSwitch,VectorSelector,OrbitMeter,BeaconDisclosure,TetherTabs,ThreadNotice};
export {clamp} from "./orbit-meter/index.js";
export {nextTab} from "./tether-tabs/index.js";
export const components=Object.freeze({"orbit-switch":OrbitSwitch,"vector-selector":VectorSelector,"orbit-meter":OrbitMeter,"beacon-disclosure":BeaconDisclosure,"tether-tabs":TetherTabs,"thread-notice":ThreadNotice});
export function registerOrbitLoom(target=globalThis.customElements){if(!target)return false;for(const [key,type] of Object.entries(components))if(!target.get(key))target.define(key,type);return true}
registerOrbitLoom();
