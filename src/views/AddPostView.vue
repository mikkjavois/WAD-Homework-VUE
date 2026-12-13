<template>
    <div class="post-container">
        <form class="post-form" @submit.prevent="addPost">
            <h2>Add Post</h2>

            <div class="form-row">
                <label for="body">Body</label>
                <input
                    id="body"
                    v-model="body"
                    placeholder="body"
                    required
                />
            </div>

            <p v-if="errorMessage" class="error-message">
                {{ errorMessage }}
            </p>

            <div class="post-actions">
                <button type="submit" class="action-btn">Add</button>
            </div>
        </form>
    </div>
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
.post-container {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2em 1em;
}

.post-form {
    background-color: #e4ebe5;
    border-radius: 15px;
    padding: 2em 2.5em;
    width: 100%;
    max-width: 420px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 1.2em;
}

.post-form h2 {
    margin: 0;
}

.form-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1em;
}

.form-row label {
    font-weight: bold;
    color: #2c3e50;
}

.form-row input {
    flex: 1;
    min-width: 0;
    padding: 0.65em 1em;
    border: none;
    border-radius: 15px;
    font-size: 1rem;
    outline: none;
}

.form-row input:focus {
    box-shadow: 0 0 0 2px darkcyan;
}

.post-actions {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 1em;
    margin-top: 1em;
}

.action-btn {
    background-color: #8ab6d6;
    color: #1d2d3a;
    font-weight: bold;
    font-size: 1rem;
    border: none;
    border-radius: 20px;
    padding: 0.6em 1.8em;
    cursor: pointer;
    margin-bottom: 1em;
}

.action-btn:hover {
    background-color: #72a5ca;
}

.error-message {
    color: #b00020;
    font-style: italic;
    font-size: 0.9rem;
    text-align: left;
    margin: 0;
}
</style>