<script lang="ts">
    import { Button } from '#lib/components/ui/button/index.js';
    import { Input } from '#lib/components/ui/input/index.js';
    import { Label } from '#lib/components/ui/label/index.js';
    import { signInWithEmail } from '#lib/auth/actions.js';
    import {getErrorMessage, validateSignIn} from "#lib/auth/errors.js";

    // Define the props for the SignInForm component
    let { onError }: { onError: (message: string) => void } = $props();
    let email = $state('');
    let password = $state('');
    let busy = $state(false);

    // Handle the form submission for email/password sign-in
    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();

        // Used to send our own validation messages rather than the default browser messages
        const validationError  = validateSignIn({email, password});
        onError(validationError);
        if (validationError) return;

        busy = true;
        // Attempt to sign in with email and password and handle any errors
        try {
            await signInWithEmail(email, password);
        } catch (error) {
            onError(getErrorMessage(error));
        } finally {
            busy = false;
        }
    }
</script>

<form novalidate onsubmit={handleSubmit}>
    <div class="flex flex-col gap-6">
        <div class="grid gap-2">
            <Label for="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" autocomplete="email" bind:value={email} />
        </div>
        <div class="grid gap-2">
            <Label for="password">Password</Label>
            <Input id="password" type="password" placeholder="must have at least 8 characters" autocomplete="new-password" bind:value={password} />
        </div>
        <Button type="submit" class="w-full" disabled={busy}>Sign In</Button>
    </div>
</form>