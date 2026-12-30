<script setup lang="ts">
const route = useRoute();

const { data: post } = await useAsyncData(route.path, () =>
  queryCollection('posts').path(route.path).first(),
);

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Не найдено'});
}

useSeoMeta({
  title: post.value.title,
  description: post.value.description ?? '',
  ogImage: post.value.image,
});
</script>

<template>
  <article v-if="post">
    <h1>{{ post.title }}</h1>
    <time class="date">{{ post.date }}</time>
    <img :src=post.image :alt=post.alt />
    <ContentRenderer :value="post" />
  </article>
</template>

<style scoped>
.date {
  display: block;
  margin: .5rem 0 2rem;
  color: #888;
  font-size: .875rem;
}
</style>
