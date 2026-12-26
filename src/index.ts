import VSwatches from './components/VSwatches.vue';
export { Meta } from '@/types/Meta';
export type { SwatchesProp } from '@/types/VSwatchesColor';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- for Vue app instance typing
const installVSwatches = (app: any): void => app.component('VSwatches', VSwatches);

export { VSwatches as default, installVSwatches as install };
