<script lang="ts">
    import { goto } from '$app/navigation';
    import { Button } from '#lib/components/ui/button/index.js';
    import { Input } from '#lib/components/ui/input/index.js';
    import { FieldGroup, Field, FieldLabel, FieldDescription } from '#lib/components/ui/field/index.js';
    import { joinWithInvite } from '#lib/patients/actions.js';
    import { validateInviteCode } from '#lib/patients/validation.js';
    import { getErrorMessage } from '#lib/auth/errors.js';

    // Define the props for the JoinPatientForm component
    let { onError }: { onError: (message: string) => void } = $props();

    let code = $state('');
    let busy = $state(false);

    // Handle the form submission for joining a patient with an invite code
    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();

        // Used to send own validation messages rather than the default browser messages
        const validationError = validateInviteCode(code);
        onError(validationError);
        if (validationError) return;

        busy = true;
        // Join the patient if it fails then show the error and let them try again
        try {
            await joinWithInvite(code);
        } catch (error) {
            console.error(error);
            onError(getErrorMessage(error));
            busy = false;
            return;
        }

        // Joined so the button stays disabled and move on to the final onboarding step
        await goto('/onboarding/finish');
    }
</script>

<form novalidate onsubmit={handleSubmit}>
    <FieldGroup>
        <Field>
            <FieldLabel for="invite-code">Invite code</FieldLabel>
            <Input id="invite-code" placeholder="e.g. K7Q2M9XA" autocomplete="off" class="uppercase" bind:value={code} />
            <FieldDescription>Ask the patient's main carer for a code if you don't have one.</FieldDescription>
        </Field>

        <Field>
            <Button type="submit" disabled={busy}>Join</Button>
        </Field>
    </FieldGroup>
</form>