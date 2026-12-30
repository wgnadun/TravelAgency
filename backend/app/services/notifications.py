"""Optional receipts after a travel enquiry has been committed."""

import logging
from email.message import EmailMessage
from smtplib import SMTP_SSL
from ssl import create_default_context

from app.core.config import settings

logger = logging.getLogger(__name__)


def notify_inquiry(reference: str, guest_email: str) -> None:
    if not (settings.SMTP_HOST and settings.SMTP_FROM and settings.INQUIRY_INBOX):
        return

    # Keep form text out of emails. Staff read personal details in the private inbox.
    recipients = [
        (settings.INQUIRY_INBOX, "New travel enquiry",
         f"Review enquiry {reference} in your private inbox."),
        (guest_email, "Your Ceylon Asiri enquiry",
         f"Thank you for contacting Ceylon Asiri. Your reference is {reference}. "
         "We have received your request and will follow up by email. "
         "Your trip is only booked once confirmed in writing."),
    ]
    try:
        with SMTP_SSL(settings.SMTP_HOST, settings.SMTP_PORT, timeout=10,
                      context=create_default_context()) as smtp:
            if settings.SMTP_USER:
                smtp.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
            for address, subject, text in recipients:
                try:
                    mail = EmailMessage()
                    mail["From"] = settings.SMTP_FROM
                    mail["To"] = address
                    mail["Subject"] = subject
                    mail.set_content(text)
                    smtp.send_message(mail)
                except (OSError, ValueError) as exc:
                    logger.warning("Receipt failed for %s (%s)", reference, type(exc).__name__)
    except (OSError, ValueError) as exc:
        logger.warning("Mail connection failed for %s (%s)", reference, type(exc).__name__)
