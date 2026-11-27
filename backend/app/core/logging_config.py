import os
import logging
from logging.handlers import RotatingFileHandler

LOGS_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
    "logs"
)
os.makedirs(LOGS_DIR, exist_ok=True)
APP_LOG_PATH = os.path.join(LOGS_DIR, "app.log")

# Compact shorthand format: Single-line, high-density, no verbose bloat
LOG_FORMAT = "%(asctime)s [%(levelname).4s] %(message)s"
DATE_FORMAT = "%H:%M:%S"

def setup_logging():
    """Initializes compact, single-line shorthand logging writing to backend/logs/app.log."""
    root_logger = logging.getLogger()
    root_logger.setLevel(logging.DEBUG)

    if root_logger.hasHandlers():
        root_logger.handlers.clear()

    formatter = logging.Formatter(LOG_FORMAT, datefmt=DATE_FORMAT)

    # 1. Console Stream (compact)
    console_handler = logging.StreamHandler()
    console_handler.setLevel(logging.INFO)
    console_handler.setFormatter(formatter)
    root_logger.addHandler(console_handler)

    # 2. Compact Rotating App Log (All events including DEBUG, max 5MB, 3 backups)
    file_handler = RotatingFileHandler(
        APP_LOG_PATH,
        maxBytes=5 * 1024 * 1024,
        backupCount=3,
        encoding="utf-8"
    )
    file_handler.setLevel(logging.DEBUG)
    file_handler.setFormatter(formatter)
    root_logger.addHandler(file_handler)

    logging.getLogger("uvicorn.access").setLevel(logging.WARNING)

logger = logging.getLogger("app")
