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
            <input type="text" v-model="searchMovie" class="form-control" placeholder="Search movie">
            <div class="row mt-3">
                <MovieCard v-for="movie in movies" :key="movie.id" :movie="movie"/>
            </div>
        </div>
    </section>
</template>


<script setup>
import { computed, ref } from 'vue'
import MovieCard from './MovieCard.vue';

const movies = ref([
    {
        id: 1,
        title: 'Avengers: Endgame',
        genre: 'Action',
        year: 2019
    },
    {
        id: 2,
        title: 'The Conjuring',
        genre: 'Horror',
        year: 2013
    },
    {
        id: 3,
        title: 'Titanic',
        genre: 'Romance',
        year: 1997
    }
]);
const searchMovie = ref('');

const totalMovies = computed(()=>{
    return movies.value.length;
});
</script>