<script lang="ts">
    import { Button } from '#lib/components/ui/button/index.js';
    import { Input } from '#lib/components/ui/input/index.js';
    import { FieldGroup, Field, FieldLabel } from '#lib/components/ui/field/index.js';
    import { signInWithEmail } from '#lib/auth/actions.js';
    import { getErrorMessage } from '#lib/auth/errors.js';
    import { validateSignIn } from '#lib/auth/validation.js';

    // Define the props for the SignInForm component
    let { onError }: { onError: (message: string) => void } = $props();
    let email = $state('');
    let password = $state('');
    let busy = $state(false);

    // Handle the form submission for email/password sign-in
    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();

        // Used to send our own validation messages rather than the default browser messages
        const validationError = validateSignIn({ email, password });
        onError(validationError);
        if (validationError) return;

        busy = true;
        // Attempt to sign in with email and password and handle any errors
        try {
            await signInWithEmail({ email, password });
        } catch (error) {
            onError(getErrorMessage(error));
        } finally {
            busy = false;
        }
    }
</script>

<form novalidate onsubmit={handleSubmit}>
    <FieldGroup>
        <Field>
            <FieldLabel for="email">Email</FieldLabel>
            <Input id="email" type="email" placeholder="you@example.com" autocomplete="email" bind:value={email} />
        </Field>

        <Field>
            <FieldLabel for="password">Password</FieldLabel>
            <Input id="password" type="password" autocomplete="current-password" bind:value={password} />
        </Field>

        <Field>
            <Button type="submit" disabled={busy}>Sign in</Button>
        </Field>
    </FieldGroup>
</form>