<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<template>
  <div class="layout">
    <header class="header">
      <NuxtLink to="/" class="brand">Дневник</NuxtLink>
      <nav>
        <NuxtLink to="/about">О сайте</NuxtLink>
      </nav>
    </header>
    <main class="main">
      <slot />
    </main>
    <footer class="footer">© {{ year }}</footer>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.header {
  display: flex;
  justify-content: space-between;
  padding: 1.5rem 2rem;
  border-bottom: 1px solid #eee;
}
.brand {
  font-weight: 600;
  text-decoration: none;
  color: inherit;
}
.main {
  flex: 1;
  max-width: 720px;
  margin: 0 auto;
  padding: 2rem 1rem;
  width: 100%;
}
.footer {
  padding: 1.5rem 2rem;
  font-size: .875rem;
  color: #888;
  text-align: center;
}
</style>
