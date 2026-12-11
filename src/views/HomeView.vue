<template>
    <section class="container py-5">
        <div class="d-flex align-items-center justify-content-between">
            <div class="mb-4">
                <h4>Welcome to mini cinema</h4>
                <p>Discover your favourite movies</p>
                <button class="btn btn-primary btn-sm">Explore Movie</button>
            </div>
        </div>
        <hr>
        <div>
            <h6 class="text-center mb-3">Movie List ( {{ totalMovies }} )</h6>
            <div class="d-flex align-items-center gap-3">
                <input type="text" v-model="searchMovie" class="form-control" placeholder="Search movie ...">
                <select v-model="selectedGenre" class="form-select">
                    <option value="">All</option>
                    <div v-for="movie in filterMovies">
                        <option value="`${movie.genre}`">{{ movie.genre }}</option>
                    </div>
                </select>
            </div>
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
const selectedGenre = ref('');
const movieStore = useMovieStore();

const totalMovies = computed(()=>{
    return movieStore.movies.length;
});

const filterMovies = computed(() => 
    movieStore.movies.filter(movie => {
        const matchText = movie.title.toLowerCase().includes(searchMovie.value.toLowerCase());
        const matchGenre = selectedGenre.value === '' || movie.genre === selectedGenre.value;
        return matchText && matchGenre;
    })
);
</script>