import type { SelectItem, TabsItem } from '@nuxt/ui'
import { useColorMode, useLocalStorage } from '@vueuse/core'
import { computed, watchEffect } from 'vue'

const DEFAULT_THEME = {
  primary: 'green',
  neutral: 'zinc',
  radius: 0.375,
}

const DEFAULT_PRESET = 'forest'
const BLACK_AS_PRIMARY_STYLE_ID = 'nuxt-ui-black-as-primary'

export const themePresets = [
  { label: 'Forest', value: 'forest', primary: 'green', neutral: 'zinc', icon: 'i-lucide-tree-deciduous' },
  { label: 'Ocean', value: 'ocean', primary: 'blue', neutral: 'slate', icon: 'i-lucide-ship' },
  { label: 'Sunset', value: 'sunset', primary: 'orange', neutral: 'stone', icon: 'i-lucide-sun-dim' },
  { label: 'Berry', value: 'berry', primary: 'violet', neutral: 'mauve', icon: 'i-lucide-candy' },
] satisfies SelectItem[]

const themeModes: TabsItem[] = [
  { label: 'Light', value: 'light', icon: 'i-lucide-sun', ui: { label: 'hidden' } },
  { label: 'Dark', value: 'dark', icon: 'i-lucide-moon', ui: { label: 'hidden' } },
  { label: 'System', value: 'auto', icon: 'i-lucide-monitor', ui: { label: 'hidden' } },
]

const radiusLabels: Record<number, string> = {
  0: 'None',
  0.125: 'Extra Small',
  0.25: 'Small',
  0.375: 'Medium',
  0.5: 'Large',
}

const primaryColors = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
]

const neutralColors = ['slate', 'gray', 'zinc', 'neutral', 'stone', 'taupe', 'mauve', 'mist', 'olive']

const radiuses = [0, 0.125, 0.25, 0.375, 0.5]
const radiusOptions = radiuses.map((value) => ({
  label: radiusLabels[value] ?? String(value),
  value,
}))

type ColorClasses = {
  text?: string
  background: string
}

const colorClasses: Record<string, ColorClasses> = {
  amber: { text: '!text-amber-500 !dark:text-amber-400', background: '!bg-amber-500 dark:!bg-amber-400' },
  blue: { text: '!text-blue-500 !dark:text-blue-400', background: '!bg-blue-500 dark:!bg-blue-400' },
  cyan: { text: '!text-cyan-500 !dark:text-cyan-400', background: '!bg-cyan-500 dark:!bg-cyan-400' },
  emerald: { text: '!text-emerald-500 !dark:text-emerald-400', background: '!bg-emerald-500 dark:!bg-emerald-400' },
  fuchsia: { text: '!text-fuchsia-500 !dark:text-fuchsia-400', background: '!bg-fuchsia-500 dark:!bg-fuchsia-400' },
  gray: { text: '!text-gray-500 !dark:text-gray-400', background: '!bg-gray-500 dark:!bg-gray-400' },
  indigo: { text: '!text-indigo-500 !dark:text-indigo-400', background: '!bg-indigo-500 dark:!bg-indigo-400' },
  green: { text: '!text-green-500 !dark:text-green-400', background: '!bg-green-500 dark:!bg-green-400' },
  lime: { text: '!text-lime-500 !dark:text-lime-400', background: '!bg-lime-500 dark:!bg-lime-400' },
  orange: { text: '!text-orange-500 !dark:text-orange-400', background: '!bg-orange-500 dark:!bg-orange-400' },
  pink: { text: '!text-pink-500 !dark:text-pink-400', background: '!bg-pink-500 dark:!bg-pink-400' },
  purple: { text: '!text-purple-500 !dark:text-purple-400', background: '!bg-purple-500 dark:!bg-purple-400' },
  red: { text: '!text-red-500 !dark:text-red-400', background: '!bg-red-500 dark:!bg-red-400' },
  rose: { text: '!text-rose-500 !dark:text-rose-400', background: '!bg-rose-500 dark:!bg-rose-400' },
  sky: { text: '!text-sky-500 !dark:text-sky-400', background: '!bg-sky-500 dark:!bg-sky-400' },
  teal: { text: '!text-teal-500 !dark:text-teal-400', background: '!bg-teal-500 dark:!bg-teal-400' },
  violet: { text: '!text-violet-500 !dark:text-violet-400', background: '!bg-violet-500 dark:!bg-violet-400' },
  yellow: { text: '!text-yellow-500 !dark:text-yellow-400', background: '!bg-yellow-500 dark:!bg-yellow-400' },
  black: { text: '!text-black !dark:text-white', background: '!bg-black dark:!bg-white' },
  slate: { background: '!bg-slate-500 dark:!bg-slate-400' },
  zinc: { background: '!bg-zinc-500 dark:!bg-zinc-400' },
  neutral: { background: '!bg-neutral-500 dark:!bg-neutral-400' },
  stone: { background: '!bg-stone-500 dark:!bg-stone-400' },
  taupe: { background: '!bg-[#8f857d] dark:!bg-[#a89f97]' },
  mauve: { background: '!bg-[#8e828a] dark:!bg-[#a79ba3]' },
  mist: { background: '!bg-[#7c8b9b] dark:!bg-[#97a4b2]' },
  olive: { background: '!bg-[#858b77] dark:!bg-[#9da38f]' },
}

const presetIconColors: Record<string, string> = {}
const presetColorBgClasses: Record<string, string> = {}

for (const [color, { text, background }] of Object.entries(colorClasses)) {
  presetColorBgClasses[color] = background

  if (text) {
    presetIconColors[color] = text
  }
}

const _primary = useLocalStorage('nuxt-ui-primary', DEFAULT_THEME.primary)
const _neutral = useLocalStorage('nuxt-ui-neutral', DEFAULT_THEME.neutral)
const _radius = useLocalStorage('nuxt-ui-radius', DEFAULT_THEME.radius)
const _blackAsPrimary = useLocalStorage('nuxt-ui-black-as-primary', false)
const _themePreset = useLocalStorage<string | null>('nuxt-ui-theme-preset', null)

if (typeof window !== 'undefined') {
  watchEffect(() => {
    if (typeof document === 'undefined') return

    document.documentElement.style.setProperty('--ui-radius', `${_radius.value}rem`)

    let styleEl = document.getElementById(BLACK_AS_PRIMARY_STYLE_ID)
    if (_blackAsPrimary.value) {
      if (!styleEl) {
        styleEl = document.createElement('style')
        styleEl.id = BLACK_AS_PRIMARY_STYLE_ID
        document.head.appendChild(styleEl)
      }
      styleEl.innerHTML = `:root { --ui-primary: black; } .dark { --ui-primary: white; }`
    } else if (styleEl) {
      styleEl.remove()
    }
  })
}

let syncedAppConfig: ReturnType<typeof useAppConfig> | null = null

function colorOptions(colors: readonly string[]): SelectItem[] {
  return colors.map((color) => ({
    label: color.charAt(0).toUpperCase() + color.slice(1),
    value: color,
    chip: {
      ui: {
        base: presetColorBgClasses[color] ?? `!bg-${color}-500`,
      },
    },
  }))
}

export function useTheme() {
  const appConfig = useAppConfig()
  const colorMode = useColorMode({ emitAuto: true })

  if (syncedAppConfig !== appConfig) {
    syncedAppConfig = appConfig
    watchEffect(() => {
      if (appConfig?.ui?.colors) {
        appConfig.ui.colors.primary = _primary.value
        appConfig.ui.colors.neutral = _neutral.value
      }
    })
  }

  const neutral = computed({
    get: () => _neutral.value,
    set(option: string) {
      _neutral.value = option
      _themePreset.value = 'custom'
    },
  })

  const primary = computed({
    get: () => (_blackAsPrimary.value ? 'black' : _primary.value),
    set(option: string) {
      if (option === 'black') {
        setBlackAsPrimary(true)
        return
      }

      _primary.value = option
      setBlackAsPrimary(false)
    },
  })

  const radius = computed({
    get: () => _radius.value,
    set(option: number) {
      _radius.value = option
    },
  })

  const blackAsPrimary = computed(() => _blackAsPrimary.value)

  const themePreset = computed({
    get: () => {
      if (_themePreset.value === 'custom') {
        return 'custom'
      }

      const selectedPreset = themePresets.find((preset) => preset.value === _themePreset.value)

      if (selectedPreset && selectedPreset.primary === _primary.value && selectedPreset.neutral === _neutral.value) {
        return selectedPreset.value
      }

      if (_blackAsPrimary.value) {
        return 'custom'
      }

      return themePresets.find((preset) => preset.primary === _primary.value && preset.neutral === _neutral.value)?.value ?? 'custom'
    },
    set(value: string) {
      if (value === 'custom') {
        _themePreset.value = 'custom'
        return
      }

      const preset = themePresets.find((option) => option.value === value)

      if (!preset) {
        return
      }

      _primary.value = preset.primary
      _neutral.value = preset.neutral
      _blackAsPrimary.value = false
      _themePreset.value = preset.value
    },
  })

  const activePreset = computed(() => themePresets.find((preset) => preset.value === themePreset.value))

  const primaryOptions = computed<SelectItem[]>(() => [
    {
      label: 'Black',
      value: 'black',
      chip: {
        ui: {
          base: presetColorBgClasses.black,
        },
      },
    },
    ...colorOptions(primaryColors),
  ])

  const neutralOptions = computed<SelectItem[]>(() => colorOptions(neutralColors))

  const themePresetOptions = computed<SelectItem[]>(() => [
    ...themePresets.map((preset) => ({
      ...preset,
      ui: { itemLeadingIcon: presetIconColors[preset.primary] },
    })),
    {
      label: 'Custom',
      value: 'custom',
      icon: 'i-lucide-settings-2',
      ui: { itemLeadingIcon: 'text-dimmed' },
    },
  ])

  const themePresetIcon = computed(() => (themePreset.value === 'custom' ? 'i-lucide-settings-2' : activePreset.value?.icon))
  const themePresetIconClass = computed(() => (themePreset.value === 'custom' ? 'text-dimmed' : presetIconColors[activePreset.value?.primary ?? '']))

  function setBlackAsPrimary(value: boolean) {
    _blackAsPrimary.value = value
    _themePreset.value = 'custom'
  }

  function resetTheme() {
    _primary.value = DEFAULT_THEME.primary
    _neutral.value = DEFAULT_THEME.neutral
    _radius.value = DEFAULT_THEME.radius
    _blackAsPrimary.value = false
    _themePreset.value = DEFAULT_PRESET
  }

  const isCustomized = computed(() => {
    return (
      _primary.value !== DEFAULT_THEME.primary ||
      _neutral.value !== DEFAULT_THEME.neutral ||
      _radius.value !== DEFAULT_THEME.radius ||
      _blackAsPrimary.value
    )
  })

  return {
    neutralColors,
    neutral,
    neutralOptions,
    primaryColors,
    primary,
    primaryOptions,
    blackAsPrimary,
    setBlackAsPrimary,
    themePresets,
    themePreset,
    radiuses,
    radius,
    resetTheme,
    isCustomized,
    colorMode,
    themeModes,
    radiusOptions,
    themePresetOptions,
    themePresetIcon,
    themePresetIconClass,
  }
}
