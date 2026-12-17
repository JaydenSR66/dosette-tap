from config import TAP_COOLDOWN_SECONDS
from cooldown import is_in_cooldown

# Checks the same tag tapped again during the cooldown is ignored
def test_same_tag_during_cooldown_is_ignored():
    assert is_in_cooldown("90cd5a5c", "90cd5a5c", 100 + TAP_COOLDOWN_SECONDS - 1, 100)

# Checks the same tag is accepted again once the cooldown has passed
def test_same_tag_after_cooldown_is_accepted():
    assert not is_in_cooldown("90cd5a5c", "90cd5a5c", 100 + TAP_COOLDOWN_SECONDS, 100)

# Checks a different tag is accepted straight away even during the cooldown
def test_different_tag_is_accepted():
    assert not is_in_cooldown("f04cea5c", "90cd5a5c", 101, 100)

# Checks the very first tap is accepted when there's no previous tag yet
def test_first_tap_is_accepted():
    assert not is_in_cooldown("90cd5a5c", None, 0, 0)