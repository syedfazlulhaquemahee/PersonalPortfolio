export type Waypoint = {
  id: string;        // anchor id
  fix: string;       // 5-letter fix
  name: string;      // section name
  coord: [number, number]; // [lat, lon] degrees
  coordLabel: string;
};

export const WAYPOINTS: Waypoint[] = [
  { id: "dprtr", fix: "DPRTR", name: "Departure",       coord: [ 40.79, -73.13], coordLabel: "N 40°47' · W 073°08'" },
  { id: "about", fix: "ABOUT", name: "About",           coord: [ 40.71, -74.00], coordLabel: "N 40°42' · W 074°00'" },
  { id: "skair", fix: "SKAIR", name: "Skairova",        coord: [ 51.47, -0.45 ], coordLabel: "N 51°28' · W 000°27'" },
  { id: "wrhse", fix: "WRHSE", name: "Warehouse OS",    coord: [ 41.31,  69.28], coordLabel: "N 41°19' · E 069°17'" },
  { id: "clarn", fix: "CLARN", name: "Clarion Hotel",   coord: [ 59.91,  10.75], coordLabel: "N 59°55' · E 010°45'" },
  { id: "adlph", fix: "ADLPH", name: "Adelphi",         coord: [ 40.72, -73.65], coordLabel: "N 40°43' · W 073°39'" },
  { id: "stack", fix: "STACK", name: "Stack",           coord: [ 35.68, 139.69], coordLabel: "N 35°41' · E 139°41'" },
  { id: "arrvl", fix: "ARRVL", name: "Arrival",         coord: [-33.87, 151.21], coordLabel: "S 33°52' · E 151°12'" },
];

/** Convert lat/lon (deg) to unit-sphere xyz (three.js convention: y up). */
export function latLonToXYZ(lat: number, lon: number, r = 1): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -r * Math.sin(phi) * Math.cos(theta);
  const z =  r * Math.sin(phi) * Math.sin(theta);
  const y =  r * Math.cos(phi);
  return [x, y, z];
}
