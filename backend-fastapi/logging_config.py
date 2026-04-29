import logging
import logging.config

LOGGING_CONFIG = {
    # Required. Must be 1. Identifies the schema version for dictConfig.
    "version": 1,

    # When False, loggers created before this config is applied keep working.
    # When True, those pre-existing loggers are silently disabled.
    # Keep False so third-party libraries (httpx, sqlalchemy, etc.) still log.
    "disable_existing_loggers": False,

    # Formatters control HOW each log line looks.
    # Referenced by name in handlers below.
    "formatters": {
        # Compact format: timestamp, level, logger name, message.
        # Usage: assign to a handler via "formatter": "default"
        "default": {
            "format": "%(asctime)s | %(levelname)s | %(name)s | %(message)s"
        },
        # Verbose format: adds filename and line number for debugging.
        # Usage: assign to a handler via "formatter": "detailed"
        # Useful for file handlers or when debugging specific issues.
        "detailed": {
            "format": "%(asctime)s | %(levelname)s | %(name)s | %(filename)s:%(lineno)d | %(message)s"
        }
    },

    # Handlers control WHERE logs go (console, file, network, etc.).
    # Each handler uses one formatter and can have its own level filter.
    "handlers": {
        # Prints to stdout/stderr. StreamHandler defaults to sys.stderr.
        # To log to a file instead, use "class": "logging.FileHandler" with "filename": "app.log"
        "console": {
            "class": "logging.StreamHandler",
            "formatter": "default"
        }
    },

    # Loggers control WHICH modules log and at what level.
    # In code: logger = logging.getLogger("some.name")
    # The logger name is matched hierarchically: "app.weburls" falls under "app".
    "loggers": {
        # Root logger ("") -- catches everything not handled by a specific logger.
        # In code: logging.getLogger() or logging.getLogger("anything.not.listed.below")
        "": {
            "handlers": ["console"],
            "level": "INFO"
        },
        # Uvicorn's general logger -- startup/shutdown messages.
        # Set to "WARNING" to silence startup banners.
        "uvicorn": {
            "level": "INFO"
        },
        # Uvicorn error logger -- application exceptions, tracebacks.
        # Keep at "INFO" or lower to always see errors.
        "uvicorn.error": {
            "level": "INFO"
        },
        # Uvicorn access logger -- one line per HTTP request (method, path, status).
        # Set to "WARNING" to hide request logs, useful in production with external access logs.
        "uvicorn.access": {
            "level": "INFO"
        }
    }
}


def setup_logging():
    """Call once at app startup (e.g. in main.py) to apply the config.

    Usage:
        from logging_config import setup_logging
        setup_logging()

    Then in any module:
        import logging
        logger = logging.getLogger(__name__)
        logger.info("message")
    """
    logging.config.dictConfig(LOGGING_CONFIG)
