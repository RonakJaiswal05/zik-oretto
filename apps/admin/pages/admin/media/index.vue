<template>
  <NuxtLayout name="admin" title="Media" :breadcrumbs="[{ label: 'Media' }]">
    <MediaLibrary />
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
</script>
