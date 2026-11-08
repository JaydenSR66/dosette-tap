<script lang="ts">
    import type { Snippet } from 'svelte';
    import PillBottleIcon from '@lucide/svelte/icons/pill-bottle';
    import * as Card from '#lib/components/ui/card/index.js';
    import { FieldDescription } from '#lib/components/ui/field/index.js';
    import { Progress } from '#lib/components/ui/progress/index.js';
    import { logout } from '#lib/auth/actions.js';

    // Total number of onboarding steps, used to fill the progress bar
    const totalSteps = 4;

    // Define the props for the OnboardingCard component
    let {
        step,
        title,
        description,
        error = $bindable(''),
        children
    }: {
        step: number;
        title: string;
        description: string;
        error?: string;
        children: Snippet;
    } = $props();
</script>

<div class="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
    <div class="flex w-full max-w-md flex-col gap-6">
        <!-- Logo -->
        <div class="flex items-center gap-2 self-center font-medium">
            <div class="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
                <PillBottleIcon class="size-4" />
            </div>
            DosetteTap
        </div>

        <Card.Root class="overflow-hidden pb-0">
            <!-- Header with title and description -->
            <Card.Header class="text-center">
                <Card.Title class="text-xl">{title}</Card.Title>
                <Card.Description>{description}</Card.Description>
            </Card.Header>

            <Card.Content class="flex flex-col gap-4">
                <!-- Render the children content passed to the OnboardingCard component -->
                {@render children()}

                <!-- Display an error message if one exists -->
                {#if error}
                    <p class="text-destructive text-sm">{error}</p>
                {/if}
            </Card.Content>

            <!-- Progress along the bottom edge of the card -->
            <div class="flex flex-col gap-2">
                <p class="text-muted-foreground text-center text-xs">Step {step} of {totalSteps}</p>
                <Progress value={(step / totalSteps) * 100} class="h-1.5 rounded-none" />
            </div>
        </Card.Root>

        <!-- Lets someone who signed in with the wrong account get out of onboarding -->
        <FieldDescription class="text-center">
            Not you? <button type="button" class="underline underline-offset-4" onclick={logout}>Sign out</button>
        </FieldDescription>
    </div>
</div>