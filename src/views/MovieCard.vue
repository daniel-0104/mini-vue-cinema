<template>
    <div class="col-lg-4 mb-3">
        <div class="bg-white shadow-sm border rounded p-3">
            <h6>{{ movie.title }}</h6>
            <small class="bg-secondary rounded text-white px-2">{{ movie.genre }}</small>
            <p>Release Date : {{ movie.year }}</p>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    movie: Object
})
</script>