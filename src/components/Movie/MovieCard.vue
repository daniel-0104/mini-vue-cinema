<template>
    <div class="col-lg-4 mb-3">
        <div class="bg-white shadow-sm border rounded p-3">
            <h6>{{ movie.title }}</h6>
            <small class="bg-secondary rounded text-white px-2">{{ movie.genre }}</small>
            <p>Release Date : {{ movie.year }}</p>
            <RouterLink :to="`/movies/${movie.id}`" class="btn btn-primary btn-sm">
                View Detail
            </RouterLink>
            <div v-if="showActions" class="mt-2 d-flex justify-content-end">
                <button @click="$emit('edit',movie)" class="btn btn-warning btn-sm">Edit</button>
                <button @click="$emit('delete',movie.id)" class="btn btn-danger btn-sm ms-3">Delete</button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
const props = defineProps({
    movie: Object,
    showActions: {
        type: Boolean,
        default: false
    }
})
const emit = defineEmits(['edit', 'delete'])
</script>