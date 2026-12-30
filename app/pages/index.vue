<script setup lang="ts">
useSeoMeta({ title: 'Дневник', description: 'Личные заметки и размышления' });

const posts = await queryCollection('posts')
  .where('draft', '=', false)
  .order('date', 'DESC')
  .all();
</script>

<template>
  <section>
    <h1>Дневник</h1>
    <ul class="list">
      <li v-for="post in posts" :key="post.path" class="item">
        <NuxtLink :to="post.path" class="link">
          <h2 class="title">{{ post.title }}</h2>
          <p v-if="post.description" class="desc">{{ post.description }}</p>
          <time class="date">{{ post.date }}</time>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.list {
  list-style-type: none;
  padding: 0;
}
.item {
  padding: 1.25rem 0;
  border-bottom: 1px solid #eee;
}
.link {
  text-decoration: none;
  color: inherit;
  display: block;
}
.title {
  margin: 0 0 .25rem;
  font-size: 1.25rem;
}
.desc {
  margin: 0 0 .5rem;
  color: #555;
}
.date {
  font-size: .875rem;
  color: #888;
}
</style>