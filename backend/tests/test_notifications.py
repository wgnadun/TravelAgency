from unittest.mock import patch

from app.core.config import settings
from app.services.notifications import notify_inquiry


def test_no_mail_when_unconfigured(monkeypatch):
    monkeypatch.setattr(settings, "SMTP_HOST", "")
    with patch("app.services.notifications.SMTP_SSL") as client:
        notify_inquiry("test-id", "guest@example.test")
        client.assert_not_called()


def test_sends_separate_receipts(monkeypatch):
    monkeypatch.setattr(settings, "SMTP_HOST", "smtp.example.test")
    monkeypatch.setattr(settings, "SMTP_FROM", "hello@example.test")
    monkeypatch.setattr(settings, "INQUIRY_INBOX", "staff@example.test")
    with patch("app.services.notifications.SMTP_SSL") as client:
        notify_inquiry("test-id", "guest@example.test")
        smtp = client.return_value.__enter__.return_value
        messages = [call.args[0] for call in smtp.send_message.call_args_list]
        assert [str(m["To"]) for m in messages] == ["staff@example.test", "guest@example.test"]
        assert all("test-id" in m.get_content() for m in messages)
        assert "guest@example.test" not in str(messages[0])
