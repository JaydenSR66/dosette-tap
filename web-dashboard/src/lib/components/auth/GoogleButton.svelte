<script lang="ts">
    import {Button} from "#lib/components/ui/button/index.js";
    import {signInWithGoogle} from "#lib/auth/actions.js";
    import {getErrorMessage} from "#lib/auth/errors.js";

    // Define the props for the GoogleButton component
    let {onError}: { onError: (message: string) => void } = $props();
    let busy = $state(false);

    // Handle the click event for the Google sign-in button
    async function handleClick() {
        onError('');
        busy = true;

        // Attempt to sign in with Google and handle any errors
        try {
            await signInWithGoogle();
        } catch (error) {
            onError(getErrorMessage(error));
        } finally {
            busy = false;
        }
    }
</script>

<Button variant="outline" class="w-full" onclick={handleClick} disabled={busy}>Continue with Google</Button>