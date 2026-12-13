<template>
    <form @submit.prevent="addPost">
        <input v-model="body"></input>
        <button type="submit">Post</button>
    </form>
    <p style="color: red;" v-if="errorMessage">{{ errorMessage }}</p>
</template>

<script>
export default {
    name: 'post',
    data() {
        return {
            body: '',
            errorMessage: ''
        };
    },
    async mounted() {
        const authenticated = await this.$store.dispatch("IsAuthenticated");
        if (!authenticated) {
            await this.$router.push("/login");
            return;
        }
    },
    methods: {
        async addPost() {
            this.errorMessage = '';

            const response = await fetch("http://localhost:3000/api/posts", {
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                method: 'POST',
                body: JSON.stringify({ body: this.body })
            });

            const data = await response.json();

            if (!response.ok) {
                this.errorMessage = "Error: " + data.error;
                return;
            }

            this.$router.push("/");
        }
    }
}
</script>

<style scoped>
</style>