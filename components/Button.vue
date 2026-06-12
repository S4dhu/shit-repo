<template>
  <button @click="eval(code)" class="button">{{ text || 'ok' }}</button>
</template>
<script>
export default {
  props: ['text', 'code'],
  mounted() {
    window.button = this
  }
}
</script>

