<script lang="ts">
    import type { Snippet } from 'svelte';
    import * as Card from '#lib/components/ui/card/index.js';
    import { Progress } from '#lib/components/ui/progress/index.js';
    import Logo from '#lib/components/layout/Logo.svelte';

    // Define the props for the PageCard component
    let {
        title,
        description,
        error = '',
        step,
        totalSteps,
        children,
        footer,
        below
    }: {
        title: string;
        description: string;
        error?: string;
        step?: number; // Only set on onboarding pages, to show the progress bar
        totalSteps?: number;
        children: Snippet;
        footer?: Snippet; // Extra content at the bottom of the card, Google sign-in
        below?: Snippet; // Content under the card, the sign out link
    } = $props();

    const showProgress = $derived(step !== undefined && totalSteps !== undefined);
</script>

<div class="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
    <div class="flex w-full max-w-md flex-col gap-6">
        <Logo />

        <Card.Root class={showProgress ? 'overflow-hidden pb-0' : ''}>
            <!-- Header with title and description -->
            <Card.Header class="text-center">
                <Card.Title class="text-xl">{title}</Card.Title>
                <Card.Description>{description}</Card.Description>
            </Card.Header>

            <Card.Content class="flex flex-col gap-4">
                {@render children()}

                <!-- Display an error message if one exists -->
                {#if error}
                    <p class="text-destructive text-sm">{error}</p>
                {/if}
            </Card.Content>

            {#if footer}
                <Card.Footer class="flex-col gap-2">
                    {@render footer()}
                </Card.Footer>
            {/if}

            <!-- Progress along the bottom edge of the card, only on onboarding pages -->
            {#if showProgress}
                <div class="flex flex-col gap-2">
                    <p class="text-muted-foreground text-center text-xs">Step {step} of {totalSteps}</p>
                    <Progress value={(step! / totalSteps!) * 100} class="h-1.5 rounded-none" />
                </div>
            {/if}
        </Card.Root>

        {#if below}
            {@render below()}
        {/if}
    </div>
</div>