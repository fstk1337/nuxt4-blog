<script setup lang="ts">
useSeoMeta({
  title: 'О сайте',
  description: 'Зачем этот дневник и кто его ведёт',
});
</script>

<template>
  <section>
    <h1>О сайте</h1>

    <p>
      Это личный дневник: заметки, размышления и то, что кажется важным в моменте. Пишу для себя, но открыт к тем, кому это может быть близко.
    </p>

    <h2>Что здесь</h2>
    <ul>
      <li>небольшие статьи - мысли, наблюдения, схемы размышлений;</li>
      <li>без расписания и обязательств: пишу, когда есть что сказатЬ;</li>
      <li>без рекламы и платного доступа.</li>
    </ul>

    <h2>Кто ведёт</h2>
    <p>
      Меня зовут <strong>Виталий</strong>. Здесь - всё, что не помещается в короткие заметки.
    </p>

    <h2>Связаться</h2>
    <p>
      Почта: <a href="mailto:vit.shvaichuk@yandex.by">vit.shvaichuk@yandex.by</a>,
      Или <NuxtLink to="/">вернуться к записям</NuxtLink>.
    </p>
  </section>
</template>

<style scoped>
h1 {
  margin-bottom: 1.5rem;
}
h2 {
  margin: 2rem 0 .5rem;
  font-size: 1.125rem;
}
p {
  margin: 0 0 1rem;
  line-height: 1.7;
}
ul {
  margin: 0 0 1rem;
  padding-left: 1.25rem;
  line-height: 1.7;
}
li {
  margin-bottom: .25rem;
}
a {
  color: #2563eb;
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}
</style>
