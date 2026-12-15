<script setup lang="ts">
// 27.02.00 首页英雄图：CiRCLE 角色立绘站在彩虹圆环上（均为游戏素材）。
// 立绘是首屏最大图，立即加载并写明宽高，避免布局抖动；圆环 / 彩虹是纯装饰。
</script>

<template>
  <div class="r27-hero-art">
    <span class="ring a" aria-hidden="true"></span>
    <span class="ring b" aria-hidden="true"></span>
    <span class="ring c" aria-hidden="true"></span>
    <img
      class="arc"
      src="/images/release-27/rainbow.webp"
      width="760"
      height="398"
      alt=""
      aria-hidden="true"
      decoding="async"
    />
    <img
      class="chara"
      src="/images/release-27/circle-chara.webp"
      width="480"
      height="516"
      alt="舞萌 DX CiRCLE 的两位角色"
      fetchpriority="high"
      decoding="async"
    />
  </div>
</template>
