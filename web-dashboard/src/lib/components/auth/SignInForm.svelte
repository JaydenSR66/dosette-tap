<script lang="ts">
    import { Button } from '#lib/components/ui/button/index.js';
    import { Input } from '#lib/components/ui/input/index.js';
    import { Label } from '#lib/components/ui/label/index.js';
    import { signInWithEmail } from '#lib/auth/actions.js';
    import { getErrorMessage } from "#lib/auth/errors.js";

    // Define the props for the SignInForm component
    let { onError }: { onError: (message: string) => void } = $props();
    let email = $state('');
    let password = $state('');
    let busy = $state(false);

    // Handle the form submission for email/password sign-in
    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();
        onError('');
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

<form onsubmit={handleSubmit}>
    <div class="flex flex-col gap-6">
        <div class="grid gap-2">
            <Label for="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" bind:value={email} required />
        </div>
        <div class="grid gap-2">
            <Label for="password">Password</Label>
            <Input id="password" type="password" bind:value={password} required />
        </div>
        <Button type="submit" class="w-full" disabled={busy}>Sign In</Button>
    </div>
</form>