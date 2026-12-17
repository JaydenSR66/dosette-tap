<script lang="ts">
    import { FieldDescription } from '#lib/components/ui/field/index.js';
    import { logout } from '#lib/auth/actions.js';
</script>

<!-- Lets someone who signed in with the wrong account get out of onboarding -->
<FieldDescription class="text-center">
    Not you? <button type="button" class="underline underline-offset-4" onclick={logout}>Sign out</button>
</FieldDescription>