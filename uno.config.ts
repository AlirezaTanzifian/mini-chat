import { defineConfig, presetUno, presetAttributify, presetIcons } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(), // برای استفاده از attribute mode
    presetIcons(), // برای آیکون‌ها (اختیاری)
  ],
})
