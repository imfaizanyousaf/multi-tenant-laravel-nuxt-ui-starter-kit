<script setup lang="ts">
  import AppLogoIcon from '@/components/AppLogoIcon.vue'
  import { home, login } from '@/routes'
  import { Head, Link } from '@inertiajs/vue3'
  import { computed } from 'vue'

  const props = defineProps<{
    status: number
  }>()

  interface ActionButton {
    label: string
    to?: string
    click?: () => void
    color?: 'primary' | 'neutral'
    variant?: 'solid' | 'outline' | 'ghost' | 'subtle'
  }

  const statusNames: Record<number, string> = {
    400: 'Bad Request',
    401: 'Unauthorized',
    403: 'Forbidden',
    404: 'Not Found',
    405: 'Method Not Allowed',
    419: 'Page Expired',
    422: 'Unprocessable Entity',
    429: 'Too Many Requests',
    500: 'Internal Server Error',
    502: 'Bad Gateway',
    503: 'Service Unavailable',
    504: 'Gateway Timeout',
  }

  const statusText = computed(() => {
    const name = statusNames[props.status] || (props.status >= 500 ? 'Server Error' : 'Error')
    return `${props.status}: ${name}`
  })

  const content = computed(() => {
    switch (props.status) {
      case 401:
        return {
          title: 'Authentication required.',
          description: 'You need to be logged in to view this page.',
        }
      case 403:
        return {
          title: 'Access denied.',
          description: "You don't have the required permissions to view this resource.",
        }
      case 404:
        return {
          title: "There's nothing here.",
          description: 'The link may be mistyped, or whatever it pointed to has been deleted.',
        }
      case 419:
        return {
          title: 'Page expired.',
          description: 'Your session has timed out. Please refresh the page and try again.',
        }
      case 429:
        return {
          title: 'Too many requests.',
          description: 'You have sent too many requests recently. Please wait a moment before trying again.',
        }
      case 500:
        return {
          title: 'Server error.',
          description: 'An unexpected error occurred on our end. Please try again shortly.',
        }
      case 503:
        return {
          title: 'Temporarily unavailable.',
          description: 'We are performing maintenance. Please check back soon.',
        }
      default:
        return {
          title: 'Something went wrong.',
          description: 'We could not complete your request. Please try again.',
        }
    }
  })

  function reload(): void {
    if (typeof window !== 'undefined') {
      window.location.reload()
    }
  }

  function goBack(): void {
    if (typeof window !== 'undefined') {
      window.history.back()
    }
  }

  const actions = computed<ActionButton[]>(() => {
    switch (props.status) {
      case 401:
        return [
          { label: 'Log in', to: login.url(), color: 'primary' },
          { label: 'Go home', to: home.url(), variant: 'ghost', color: 'neutral' },
        ]
      case 403:
        return [
          { label: 'Go to the home page', to: home.url(), color: 'primary' },
          { label: 'Go back', click: goBack, variant: 'ghost', color: 'neutral' },
        ]
      case 404:
        return [
          { label: 'Go to the home page', to: home.url(), color: 'primary' },
          { label: 'Go back', click: goBack, variant: 'ghost', color: 'neutral' },
        ]
      case 419:
        return [
          { label: 'Refresh page', click: reload, color: 'primary' },
          { label: 'Go to the home page', to: home.url(), variant: 'ghost', color: 'neutral' },
        ]
      case 429:
        return [
          { label: 'Try again', click: reload, color: 'primary' },
          { label: 'Go home', to: home.url(), variant: 'ghost', color: 'neutral' },
        ]
      case 503:
        return [{ label: 'Check again', click: reload, color: 'primary' }]
      case 500:
      case 502:
      case 504:
        return [
          { label: 'Try again', click: reload, color: 'primary' },
          { label: 'Go to the home page', to: home.url(), variant: 'ghost', color: 'neutral' },
        ]
      default:
        return [
          { label: 'Try again', click: reload, color: 'primary' },
          { label: 'Go to the home page', to: home.url(), variant: 'ghost', color: 'neutral' },
        ]
    }
  })
</script>

<template>
  <div class="bg-background flex min-h-svh items-center justify-center p-6 text-default sm:p-12 md:p-16">
    <Head :title="`${props.status}: ${content.title}`" />

    <div class="w-full max-w-5xl -translate-y-6 sm:-translate-y-10 md:-translate-y-14">
      <div class="flex max-w-2xl flex-col items-start text-left">
        <Link :href="home.url()" class="group inline-flex items-center gap-2 sm:gap-3">
          <AppLogoIcon class="size-6 transition-transform group-hover:scale-105 sm:size-9 md:size-10" />
          <span class="text-base font-semibold tracking-tight text-highlighted transition-colors group-hover:text-primary sm:text-xl md:text-2xl">
            {{ $page.props.name }}
          </span>
        </Link>

        <div class="mt-8 flex flex-col items-start sm:mt-12 md:mt-16">
          <p class="font-mono text-xs tracking-tight text-neutral-500 sm:text-sm md:text-base dark:text-neutral-400">
            {{ statusText }}
          </p>

          <h1 class="mt-3 text-2xl font-bold tracking-tight text-highlighted sm:mt-4 sm:text-4xl md:text-5xl lg:text-6xl">
            {{ content.title }}
          </h1>

          <p class="mt-2.5 max-w-md text-xs leading-relaxed text-muted sm:mt-4 sm:max-w-lg sm:text-base md:max-w-xl md:text-lg">
            {{ content.description }}
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-10 sm:gap-3.5">
            <UButton
              v-for="(action, index) in actions"
              :key="index"
              :to="action.to"
              :label="action.label"
              :color="action.color ?? 'primary'"
              :variant="action.variant ?? 'solid'"
              size="lg"
              class="font-medium"
              @click="action.click?.()"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
