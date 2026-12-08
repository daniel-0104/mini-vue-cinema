<script setup>
import { RouterLink } from 'vue-router';

</script>

<template>
    <nav class="navbar navbar-expand-lg bg-dark navbar-dark">
        <div class="container">
            <RouterLink to="/" class="navbar-brand">
                Mini Cinema
            </RouterLink>

            <div class="navbar-nav">
                <RouterLink to="/" class="nav-link">Home</RouterLink>
                <RouterLink to="/movies" class="nav-link">Movies</RouterLink>
            </div>
        </div>
    </nav>
</template>


