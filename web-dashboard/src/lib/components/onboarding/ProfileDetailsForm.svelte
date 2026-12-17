<script lang="ts">
    import { goto } from '$app/navigation';
    import type { Gender } from '@shared/types';
    import { Button } from '#lib/components/ui/button/index.js';
    import { Input } from '#lib/components/ui/input/index.js';
    import { Checkbox } from '#lib/components/ui/checkbox/index.js';
    import * as Select from '#lib/components/ui/select/index.js';
    import { FieldGroup, Field, FieldLabel, FieldDescription } from '#lib/components/ui/field/index.js';
    import { DateInput } from '#lib/components/ui/date-input/index.js';
    import { authState } from '#lib/auth/state.svelte.js';
    import { saveProfileDetails } from '#lib/auth/actions.js';
    import { getErrorMessage } from '#lib/auth/errors.js';
    import { validateProfileDetails } from '#lib/auth/validation.js';

    // Define the props for the ProfileDetailsForm component
    let { onError }: { onError: (message: string) => void } = $props();

    // Google users have no saved name yet, so split their Google name
    const [googleForename = '', ...googleSurname] = (authState.user?.displayName ?? '').split(' ');

    let forename = $state(authState.profile?.forename ?? googleForename);
    let surname = $state(authState.profile?.surname ?? googleSurname.join(' '));
    let dateOfBirth = $state('');
    let gender = $state('');
    let phone = $state('');
    let termsAccepted = $state(false);
    let busy = $state(false);

    // Options for the gender dropdown
    const genderOptions: { value: Gender; label: string }[] = [
        { value: 'female', label: 'Female' },
        { value: 'male', label: 'Male' },
        { value: 'other', label: 'Other' },
        { value: 'prefer-not-to-say', label: 'Prefer not to say' }
    ];

    // Handle the form submission for the profile details
    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();

        const details = {
            forename,
            surname,
            dateOfBirth,
            gender: gender as Gender,
            phone
        };

        // Used to send our own validation messages rather than the default browser messages
        const validationError = validateProfileDetails(details, termsAccepted);
        onError(validationError);
        if (validationError) return;

        busy = true;
        // Save the details, reload the profile and move on to the next onboarding step
        try {
            await saveProfileDetails(details, !authState.profile);
            await authState.refreshProfile();
            await goto('/onboarding');
        } catch (error) {
            onError(getErrorMessage(error));
        } finally {
            busy = false;
        }
    }
</script>

<!-- ProfileDetailsForm component -->
<form novalidate onsubmit={handleSubmit}>
    <FieldGroup>
       <!-- Forename and surname fields in a grid layout -->
        <div class="grid grid-cols-2 gap-4">
            <Field>
                <FieldLabel for="forename">Forename</FieldLabel>
                <Input id="forename" autocomplete="given-name" bind:value={forename} />
            </Field>

            <Field>
                <FieldLabel for="surname">Surname</FieldLabel>
                <Input id="surname" autocomplete="family-name" bind:value={surname} />
            </Field>
        </div>
        <!-- Date of birth field with a date input component -->
        <Field>
            <FieldLabel for="date-of-birth">Date of birth</FieldLabel>
            <DateInput id="date-of-birth" bind:value={dateOfBirth} />
            <FieldDescription>You must be 18 or over to use DosetteTap.</FieldDescription>
        </Field>
        <!-- Gender selection field with a dropdown -->
        <Field>
            <FieldLabel for="gender">Gender</FieldLabel>
            <Select.Root type="single" items={genderOptions} bind:value={gender}>
                <Select.Trigger id="gender" class="w-full">
                    <Select.Value placeholder="Select…" />
                </Select.Trigger>
                <Select.Content>
                    {#each genderOptions as option (option.value)}
                        <Select.Item value={option.value} label={option.label}>{option.label}</Select.Item>
                    {/each}
                </Select.Content>
            </Select.Root>
        </Field>
        <!-- Phone number field -->
        <Field>
            <FieldLabel for="phone">Mobile number (optional)</FieldLabel>
            <Input id="phone" type="tel" placeholder="07700 900123" autocomplete="tel" bind:value={phone} />
            <FieldDescription>Needed to receive SMS alerts.</FieldDescription>
        </Field>
        <!-- Terms of service acceptance checkbox -->
            <Field orientation="horizontal">
                <Checkbox id="terms" bind:checked={termsAccepted} />
                <FieldLabel for="terms" class="font-normal">
                    I have read and agree to the Terms of Service and Privacy Policy
                </FieldLabel>
            </Field>
        <Field>
            <Button type="submit" disabled={busy}>Continue</Button>
        </Field>
    </FieldGroup>
</form>