import type { Point } from '../lib/homography';

// The lit phone screens in the last frame (187) of clip4-flows-to-cards, in frame pixels, left to right.
// Measured with tools/find-screens.mjs (an edge line fitted to each side of the glass, corners where they meet);
// measure again if the clip is re-rendered.
// Corners: top-left, top-right, bottom-right, bottom-left.
export interface ScreenSet { width: number; height: number; quads: readonly (readonly Point[])[] }

/** The landscape render (1600×900): seven phones in an arc. */
export const wideScreens: ScreenSet = {
  width: 1600, height: 900,
  quads: [
    [[94.8, 204.9], [198.2, 237], [185.5, 767.4], [74, 800.8]],
    [[244.6, 262.7], [400.2, 293.8], [392.8, 743.5], [231, 764.1]],
    [[462.7, 304.9], [639.2, 318], [636.9, 730.7], [458.1, 738.2]],
    [[710.5, 322.5], [888.3, 322.5], [888.8, 728], [710.5, 726]],
    [[959.3, 318.8], [1135.7, 305.3], [1141.5, 738.9], [962, 729.4]],
    [[1198.6, 294.6], [1355.5, 260.7], [1367.1, 761.2], [1205.9, 743.1]],
    [[1402.9, 240.7], [1504.6, 201.9], [1524.6, 798], [1412.9, 766.8]],
  ],
};

/** The portrait render (720×1280): the middle five of the same seven phones. */
export const tallScreens: ScreenSet = {
  width: 720, height: 1280,
  quads: [
    [[0.5, 518.8], [105.2, 540.5], [102.3, 826.9], [-1.1, 836.2]],
    [[143.3, 546.2], [256.8, 555.1], [254.8, 820.2], [139.7, 824.9]],
    [[302.5, 557.5], [416.1, 557.5], [417.2, 817.5], [302.5, 817.5]],
    [[461.8, 555.9], [575.6, 546.4], [579.6, 826.2], [464.2, 816.8]],
    [[614.4, 540.6], [718.7, 517.7], [720, 838], [615.6, 826.5]],
  ],
};
