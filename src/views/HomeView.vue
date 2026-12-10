<template>
    <section class="container py-5">
        <div class="d-flex align-items-center justify-content-between">
            <div class="mb-4">
                <h4>Welcome to mini cinema</h4>
                <p>Discover your favourite movies</p>
                <button class="btn btn-primary btn-sm">Explore Movie</button>
            </div>
            <div class="card shadow-sm p-3 mb-4 w-50">
                <h6 class="mb-4 text-center">{{ editingId ? 'Edit Movie' : 'Add Movie' }}</h6>
                <div>
                    <input type="text" v-model="newMovie.title" class="form-control mb-3" placeholder="Enter movie name">
                    <input type="text" v-model="newMovie.genre" class="form-control mb-3" placeholder="Enter movie genre">
                    <input type="text" v-model.number="newMovie.year" class="form-control mb-3" placeholder="Enter movie year">
                </div>
                <button class="btn btn-success" @click="saveMovie">{{  editingId ? 'Update' : 'Add'  }}</button>
            </div>
        </div>
        <hr>
        <div>
            <h6 class="text-center mb-3">Movie List ( {{ totalMovies }} )</h6>
            <input type="text" v-model="searchMovie" class="form-control" placeholder="Search movie ...">
            <div class="row mt-3">
                <MovieCard v-for="movie in filterMovies" :key="movie.id" :movie="movie" 
                    @edit="editMovie" @delete="handleDelete"
                />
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
const newMovie = ref({
    title: '',
    genre: '',
    year: ''
});
const editingId = ref(null);

const totalMovies = computed(()=>{
    return movieStore.movies.length;
});

const filterMovies = computed(() => {
    return movieStore.movies.filter(movie => {
        return movie.title.toLowerCase().includes(searchMovie.value.toLowerCase());
    });
});

function saveMovie(){
    if(!newMovie.value.title || !newMovie.value.genre || !newMovie.value.year){
        alert('please fill all field');
        return
    }

    if(editingId.value){
        movieStore.updateMovie({
            id: editingId.value,
            title: newMovie.value.title,
            genre: newMovie.value.genre,
            year: newMovie.value.year
        })
        alert('Movie updated successfully.');
    }
    else{
        movieStore.addMovie({
            title: newMovie.value.title,
            genre: newMovie.value.genre,
            year: newMovie.value.year
        })
        alert('Movie added successfully.');
    }

    newMovie.value = {
        title: '',
        genre: '',
        year: ''
    }
    editingId.value = null;
}

function editMovie(movie){
    editingId.value = movie.id;
    newMovie.value = {
        title: movie.title,
        genre: movie.genre,
        year: movie.year
    }
}

function handleDelete(id){
    if(confirm('Are you sure you want to delete this movie?')){
        movieStore.deleteMovie(id);
    }
}
</script>