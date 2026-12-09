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

    return { movies , addMovie }
});