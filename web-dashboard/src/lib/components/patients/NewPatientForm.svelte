<script lang="ts">
    import { goto } from '$app/navigation';
    import { Button } from '#lib/components/ui/button/index.js';
    import { Input } from '#lib/components/ui/input/index.js';
    import { Checkbox } from '#lib/components/ui/checkbox/index.js';
    import { FieldGroup, Field, FieldLabel } from '#lib/components/ui/field/index.js';
    import { DateInput } from '#lib/components/ui/date-input/index.js';
    import { createPatient } from '#lib/patients/actions.js';
    import { validatePatientDetails } from '#lib/patients/validation.js';
    import { getErrorMessage } from '#lib/auth/errors.js';

    // Define the props for the NewPatientForm component
    let { onError }: { onError: (message: string) => void } = $props();

    let forename = $state('');
    let surname = $state('');
    let dateOfBirth = $state('');
    let consentConfirmed = $state(false);
    let busy = $state(false);

    // Handle the form submission for setting up a new patient
    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();

        const details = { forename, surname, dateOfBirth };

        // Used to send own validation messages rather than the default browser messages
        const validationError = validatePatientDetails(details, consentConfirmed);
        onError(validationError);
        if (validationError) return;

        busy = true;
        // Save the patient, if it fails then show the error and let them try again
        try {
            await createPatient(details);
        } catch (error) {
            onError(getErrorMessage(error));
            busy = false;
            return;
        }

        // Saved, so the button stays disabled to stop the patient being created twice
        await goto('/onboarding/finish');
    }
</script>

<form novalidate onsubmit={handleSubmit}>
    <FieldGroup>
        <!-- Patient's forename and surname, autocomplete is off as these aren't the user's own details -->
        <div class="grid grid-cols-2 gap-4">
            <Field>
                <FieldLabel for="patient-forename">Forename</FieldLabel>
                <Input id="patient-forename" autocomplete="off" bind:value={forename} />
            </Field>

            <Field>
                <FieldLabel for="patient-surname">Surname</FieldLabel>
                <Input id="patient-surname" autocomplete="off" bind:value={surname} />
            </Field>
        </div>

        <Field>
            <FieldLabel for="patient-date-of-birth">Date of birth</FieldLabel>
            <DateInput id="patient-date-of-birth" bind:value={dateOfBirth} />
        </Field>

        <!-- The patient must agree to being tracked before they can be set up -->
        <Field orientation="horizontal">
            <Checkbox id="consent" bind:checked={consentConfirmed} />
            <FieldLabel for="consent" class="font-normal">
                The patient has agreed to their medication being tracked by DosetteTap
            </FieldLabel>
        </Field>

        <Field>
            <Button type="submit" disabled={busy}>Continue</Button>
        </Field>
    </FieldGroup>
</form>