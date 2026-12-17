<script lang="ts">
    import { goto } from '$app/navigation';
    import { authState } from '#lib/auth/state.svelte.js';

    // Send the user to the first onboarding step they haven't finished
    $effect(() => {
        goto(authState.hasProfileDetails ? '/onboarding/path' : '/onboarding/details', { replaceState: true });
    });
</script>