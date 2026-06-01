from datetime import datetime, timezone
from mongoengine import Document, StringField, DictField, DateTimeField


class Prediction(Document):
    kind = StringField(required=True)  # 'image' or 'voice'
    result = DictField()
    filename = StringField()
    created_at = DateTimeField(default=lambda: datetime.now(timezone.utc))

    meta = {"collection": "AmbiencePrediction", "indexes": [{"fields": ["created_at"]}]}

    def to_dict(self):
        return {
            "id": str(self.id),
            "kind": self.kind,
            "result": self.result,
            "filename": self.filename,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }
