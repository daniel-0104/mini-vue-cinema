import { defineStore } from "pinia";
import { ref } from "vue";

export const useMovieStore = defineStore('movie', () => {
    const movies = ref([
        { id: 1, title: 'Avengers: Endgame', genre: 'Action', year: 2019 },
        { id: 2, title: 'The Conjuring', genre: 'Horror', year: 2013 },
        { id: 3, title: 'Titanic', genre: 'Romance', year: 1997 }
    ])

    function addMovie(movie){
        movies.value.push({
            id: Date.now(),
            ...movie
        })
    }

    function updateMovie(updatedMovie){
        const index = movies.value.findIndex(movie => movie.id === updatedMovie.id)
        if(index !== -1){
            movies.value[index] = updatedMovie
        }
    }

    function deleteMovie(id){
        movies.value = movies.value.filter(movie => movie.id !== id);
    }

    return { movies , addMovie , updateMovie , deleteMovie }
});