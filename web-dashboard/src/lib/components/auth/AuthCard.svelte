<script lang="ts">
    import type {Snippet} from 'svelte';
    import * as Card from '#lib/components/ui/card/index.js';
    import GoogleButton from "#lib/components/auth/GoogleButton.svelte";

    // Define the props for the AuthCard component
    let {
        title,
        description,
        error = $bindable(''),
        children
    }: {
        title: string
        description: string;
        error?: string;
        children: Snippet;
    } = $props();
</script>

<main class="flex min-h-screen items-center justify-center p-4">
    <Card.Root class="w-full max-w-sm">
        <Card.Header>
            <Card.Title>{title}</Card.Title>
            <Card.Description>{description}</Card.Description>
        </Card.Header>
        <Card.Content>
            {@render children()}
        </Card.Content>
        <Card.Footer class="flex-col gap-2">
            <GoogleButton onError={(message) => (error = message)}/>
            {#if error}
                <p class="text-sm text-destructive">{error}</p>
            {/if}
        </Card.Footer>
    </Card.Root>
</main>