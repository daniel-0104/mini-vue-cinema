<template>
    <section class="container py-5">
        <div v-if="movie" class="bg-white shadow-sm border rounded p-4">
            <h3>{{ movie.title }}</h3>

            <span class="badge bg-secondary">
                {{ movie.genre }}
            </span>

            <p class="mt-3">
                Release Year: {{ movie.year }}
            </p>
        </div>

        <div v-else>
            <h4>Movie not found!</h4>
        </div>
    </section>
</template>

<script setup>
import { useMovieStore } from '@/stores/movie';
import { useRoute } from 'vue-router';

const route = useRoute();
const movieStore = useMovieStore();

const movie = movieStore.movies.find(item => item.id === Number(route.params.id));

</script>