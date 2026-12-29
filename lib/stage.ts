// The hero sculpture is a turntable of stills rendered by blender/hero.py. These numbers repeat
// that script's camera and pane, so the portrait can be laid over the input pane in CSS and stay
// glued to it as the sculpture turns. Change them in both places, then render again.
export const STAGE = {
  view: 11.6, // scene units across the image
  dist: 30, // camera distance
  elev: 9, // camera height, degrees
  frames: 21,
  yaw: [-29, -9] as const, // first and last frame, degrees
  width: 1000,
  height: 800,
  pane: { x: -2.55, y: -1.2, z: 0, w: 4.6, h: 5.75 },
};

export const REST = 0.5; // the swing position of the still image (the middle frame)
export const frameSrc = (theme: 'night' | 'day', i: number) => `/art/hero/${theme}-${String(i).padStart(2, '0')}.webp`;
export const yawAt = (pos: number) => STAGE.yaw[0] + (STAGE.yaw[1] - STAGE.yaw[0]) * pos;
