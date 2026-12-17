<script lang="ts">
    import { Button } from '#lib/components/ui/button/index.js';
    import { Input } from '#lib/components/ui/input/index.js';
    import { FieldGroup, Field, FieldLabel, FieldDescription } from '#lib/components/ui/field/index.js';
    import { signUpWithEmail } from '#lib/auth/actions.js';
    import { getErrorMessage } from '#lib/auth/errors.js';
    import { validateSignUp } from '#lib/auth/validation.js';

    // Define the props for the SignUpForm component
    let { onError }: { onError: (message: string) => void } = $props();
    let email = $state('');
    let password = $state('');
    let confirmPassword = $state('');
    let busy = $state(false);

    // Handle the form submission for email/password sign-up
    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();

        // Used to send our own validation messages rather than the default browser messages
        const validationError = validateSignUp({ email, password, confirmPassword });
        onError(validationError);
        if (validationError) return;

        busy = true;
        // Attempt to create the account and handle any errors
        try {
            await signUpWithEmail({ email, password });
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
            <Input id="password" type="password" autocomplete="new-password" bind:value={password} />
            <FieldDescription>Must be at least 8 characters.</FieldDescription>
        </Field>

        <Field>
            <FieldLabel for="confirm-password">Confirm password</FieldLabel>
            <Input id="confirm-password" type="password" autocomplete="new-password" bind:value={confirmPassword} />
        </Field>

        <Field>
            <Button type="submit" disabled={busy}>Create account</Button>
        </Field>
    </FieldGroup>
</form>