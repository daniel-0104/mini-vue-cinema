<template>
    <section class="container py-5">
        <div class="mb-4">
            <h4>Welcome to mini cinema</h4>
            <p>Discover your favourite movies</p>
            <button class="btn btn-primary btn-sm">Explore Movie</button>
        </div>
        <hr>
        <div>
            <h6 class="text-center mb-3">Movie List ( {{ totalMovies }} )</h6>
            <input type="text" v-model="searchMovie" class="form-control" placeholder="Search movie ...">
            <div class="row mt-3">
                <MovieCard v-for="movie in filterMovies" :key="movie.id" :movie="movie"/>
            </div>
        </div>
    </section>
</template>


<script setup>
import MovieCard from '@/components/Movie/MovieCard.vue';
import { useMovieStore } from '@/stores/movie';

import { computed, ref } from 'vue'

const searchMovie = ref('');
const movieStore = useMovieStore();

const totalMovies = computed(()=>{
    return movieStore.movies.length;
});

const filterMovies = computed(() => {
    return movieStore.movies.filter(movie => {
        return movie.title.toLowerCase().includes(searchMovie.value.toLowerCase());
    });
});
</script>