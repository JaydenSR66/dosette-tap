from config import TAP_COOLDOWN_SECONDS

# Returns True if the same tag is tapped again before the cooldown has passed
def is_in_cooldown(uid, last_uid, current_time, last_tap_time):
    return uid == last_uid and (current_time - last_tap_time) < TAP_COOLDOWN_SECONDS