import type { Point } from '../lib/homography';

// The lit phone screens in the last frame (187) of clip4-flows-to-cards, in frame pixels, left to right.
// Measured with tools/find-screens.mjs; measure again if the clip is re-rendered.
// Corners: top-left, top-right, bottom-right, bottom-left.
export interface ScreenSet { width: number; height: number; quads: readonly (readonly Point[])[] }

/** The landscape render (1600×900): seven phones in an arc. */
export const wideScreens: ScreenSet = {
  width: 1600, height: 900,
  quads: [
    [[110, 206], [187, 246], [173, 769], [88, 787]],
    [[256, 270], [389, 292], [387, 740], [240, 753]],
    [[465, 321], [629, 321], [626, 727], [469, 732]],
    [[725, 325], [879, 327], [880, 722], [716, 719]],
    [[969, 324], [1129, 312], [1129, 732], [970, 726]],
    [[1208, 294], [1347, 272], [1355, 755], [1216, 741]],
    [[1418, 240], [1491, 208], [1509, 787], [1426, 771]],
  ],
};

/** The portrait render (720×1280): the middle five of the same seven phones. */
export const tallScreens: ScreenSet = {
  width: 720, height: 1280,
  quads: [
    [[12, 524], [95, 540], [97, 821], [0, 829]],
    [[153, 548], [248, 556], [246, 819], [146, 820]],
    [[311, 560], [412, 562], [413, 813], [306, 813]],
    [[471, 556], [571, 551], [572, 820], [467, 813]],
    [[624, 540], [711, 526], [716, 833], [624, 825]],
  ],
};
