<script lang="ts" setup vapor>
import { VBtn, VIcon, VTooltip } from 'vuetify/components';
import colors from 'vuetify/util/colors';

import type { SwatchButtonProps } from '@/types/SwatchButtonProps.d.ts';
const {
  color,
  isSelected = false,
  size = '2rem',
  icon = 'mdi-checkbox-marked-circle',
  iconSize = '1rem',
  disabled = false,
  border = false,
  elevation,
  variant,
  tooltip = false,
  tooltipLocation = 'end'
} = defineProps<Partial<SwatchButtonProps>>();

const emit = defineEmits<{
  click: [];
}>();
</script>

<template>
  <v-tooltip v-if="color" :disabled="!tooltip" :location="tooltipLocation" :text="color">
    <template #activator="{ props: tooltipProps }">
      <v-btn
        v-bind="tooltipProps"
        class="p-0"
        :class="color === colors.shades.transparent ? 'bg-transparent' : ''"
        :width="size"
        :height="size"
        :border="border"
        :color="color"
        :disabled="disabled"
        :elevation="elevation"
        :variant="variant"
        min-width="auto"
        @click="emit('click')"
      >
        <v-icon
          v-if="isSelected"
          :size="iconSize"
          :color="color !== colors.shades.transparent ? color : undefined"
          :icon="icon"
        />
      </v-btn>
    </template>
  </v-tooltip>
  <v-btn v-else class="p-0" :width="size" :height="size" min-width="auto" variant="text" disabled />
</template>
