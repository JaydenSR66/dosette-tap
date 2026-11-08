<script lang="ts">
    import { Button } from '#lib/components/ui/button/index.js';
    import { Input } from '#lib/components/ui/input/index.js';
    import { Label } from '#lib/components/ui/label/index.js';
    import { Checkbox } from '#lib/components/ui/checkbox/index.js';
    import { signUpWithEmail } from '#lib/auth/actions.js';
    import {getErrorMessage, validateSignUp} from '#lib/auth/errors.js';

    // Define the props for the SignUpForm component
    let { onError }: { onError: (message: string) => void } = $props();
    let forename = $state('');
    let surname = $state('');
    let email = $state('');
    let password = $state('');
    let confirmPassword  = $state('');
    let termsAccepted = $state(false);
    let busy = $state(false);

    // Handle the form submission for email/password sign-up
    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();

        // Used to send our own validation messages rather than the default browser messages
        const validationError = validateSignUp({ forename, surname, email, password, confirmPassword, termsAccepted });
        onError(validationError);
        if (validationError) return;

        busy = true;
        // Attempt to create the account and handle any errors
        try {
            await signUpWithEmail(forename, surname, email, password);
        } catch (error) {
            onError(getErrorMessage(error));
        } finally {
            busy = false;
        }
    }
</script>

<form novalidate onsubmit={handleSubmit}>
    <div class="flex flex-col gap-6">
        <div class="grid grid-cols-2 gap-4">
            <div class="grid gap-2">
                <Label for="forename">Forename</Label>
                <Input id="forename" autocomplete="given-name" bind:value={forename} />
            </div>

            <div class="grid gap-2">
                <Label for="surname">Surname</Label>
                <Input id="surname" autocomplete="family-name" bind:value={surname} />
            </div>
        </div>

        <div class="grid gap-2">
            <Label for="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" autocomplete="email" bind:value={email} />
        </div>

        <div class="grid gap-2">
            <Label for="password">Password</Label>
            <Input id="password" type="password" placeholder="must have at least 8 characters" autocomplete="new-password" bind:value={password} />
        </div>

        <div class="grid gap-2">
            <Label for="confirm-password">Confirm password</Label>
            <Input id="confirm-password" type="password" autocomplete="new-password" bind:value={confirmPassword} />
        </div>

        <div class="flex items-start gap-2">
            <Checkbox id="terms" bind:checked={termsAccepted} />
            <Label for="terms" class="text-sm leading-snug font-normal">
                I have read and agree to the Terms of Service and Privacy Policy
            </Label>
        </div>

        <Button type="submit" class="w-full" disabled={busy}>Create Account</Button>
    </div>
</form>