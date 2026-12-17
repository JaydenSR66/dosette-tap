# Guide used: https://www.tutorialspoint.com/article/How-to-open-a-file-in-the-same-directory-as-a-Python-script
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

TAP_COOLDOWN_SECONDS = 10
READ_TIMEOUT = 0.5
READER_ID_PREFIX = "reader-"

# Device driver created by the nfc-led kernel module
LED_DEVICE = "/dev/nfc_led"
LED_RESULT_SECONDS = 3
LED_MIN_FLASH_SECONDS = 2

# File where taps are saved locally while Raspberry Pi is offline
OFFLINE_TAPS_PATH = os.path.join(BASE_DIR, "offline_taps.jsonl")