<script setup lang="ts">
  import type { ChipProps } from '@nuxt/ui'
  import { computed } from 'vue'

  const {
    colorMode,
    themeModes,
    neutral,
    neutralOptions,
    primary,
    primaryOptions,
    themePreset,
    radiusOptions,
    radius,
    themePresetOptions,
    themePresetIcon,
    themePresetIconClass,
  } = useTheme()

  const selectedPrimaryItem = computed(() => primaryOptions.value.find((opt: any) => opt.value === primary.value))
  const selectedNeutralItem = computed(() => neutralOptions.value.find((opt: any) => opt.value === neutral.value))
</script>

<template>
  <div class="contents">
    <UFormField
      label="Theme Mode"
      description="Choose between light, dark, or system mode."
      orientation="horizontal"
      :ui="{ root: 'flex-col md:flex-row md:items-start', container: 'mt-1 md:mt-0' }"
    >
      <UTabs v-model="colorMode" size="sm" variant="pill" :content="false" :items="themeModes" class="mt-2 w-full">
        <template #leading="{ item }">
          <UTooltip :text="item.label" :content="{ side: 'top' }" :delay-duration="0">
            <span class="inline-flex">
              <UIcon :name="item.icon" class="size-4" />
            </span>
          </UTooltip>
        </template>
      </UTabs>
    </UFormField>

    <USeparator />

    <UFormField
      label="Theme"
      description="Select a preset or customize colors manually."
      orientation="horizontal"
      :ui="{ root: 'flex-col md:flex-row md:items-start', container: 'mt-1 md:mt-0' }"
    >
      <USelect
        v-model="themePreset"
        :items="themePresetOptions"
        value-key="value"
        :icon="themePresetIcon"
        :ui="{ leadingIcon: themePresetIconClass }"
        class="mt-2 w-full min-w-fit md:mt-0 md:w-36"
      />
    </UFormField>

    <template v-if="themePreset === 'custom'">
      <USeparator />

      <UFormField
        label="Primary Color"
        description="Select an accent color for buttons, active states, and highlights."
        orientation="horizontal"
        class="pl-4"
        :ui="{ root: 'flex-col md:flex-row md:items-start', container: 'mt-1 md:mt-0' }"
      >
        <USelect v-model="primary" :items="primaryOptions" value-key="value" class="mt-2 w-full md:mt-0 md:w-36">
          <template #leading="{ item, ui }: any">
            <UChip
              v-if="item || selectedPrimaryItem"
              v-bind="(item || selectedPrimaryItem)?.chip"
              inset
              standalone
              :size="ui.itemLeadingChipSize() as ChipProps['size']"
              :class="ui.itemLeadingChip()"
            />
          </template>
        </USelect>
      </UFormField>

      <USeparator />

      <UFormField
        label="Neutral Color"
        description="Select a neutral palette for backgrounds, borders, and muted text."
        orientation="horizontal"
        class="pl-4"
        :ui="{ root: 'flex-col md:flex-row md:items-start', container: 'mt-1 md:mt-0' }"
      >
        <USelect v-model="neutral" :items="neutralOptions" value-key="value" class="mt-2 w-full md:mt-0 md:w-36">
          <template #leading="{ item, ui }: any">
            <UChip
              v-if="item || selectedNeutralItem"
              v-bind="(item || selectedNeutralItem)?.chip"
              inset
              standalone
              :size="ui.itemLeadingChipSize() as ChipProps['size']"
              :class="ui.itemLeadingChip()"
            />
          </template>
        </USelect>
      </UFormField>
    </template>

    <USeparator />

    <UFormField
      label="Border Radius"
      description="Select corner roundedness for UI elements."
      orientation="horizontal"
      :ui="{ root: 'flex-col md:flex-row md:items-start', container: 'mt-1 md:mt-0' }"
    >
      <USelect v-model="radius" :items="radiusOptions" value-key="value" class="mt-2 w-full md:w-36" />
    </UFormField>
  </div>
</template>
