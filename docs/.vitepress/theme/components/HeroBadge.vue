<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

// 首页标题上方：AWMC 标志 + CiRCLE 标志 + 版本号
const { isDark, lang } = useData()
const logo = computed(() => (isDark.value ? '/images/logo_dark.png' : '/images/logo_light.png'))
</script>

<template>
  <div class="r27-hero-badge">
    <img :src="logo" alt="AWMC" width="60" height="40" />
    <img
      src="/images/release-27/circle-logo.webp?v=2"
      width="83"
      height="40"
      :alt="lang === 'en-US' ? 'maimai DX CiRCLE' : '舞萌 DX CiRCLE'"
    />
    <span class="r27-ver">27.02.00</span>
  </div>
</template>
