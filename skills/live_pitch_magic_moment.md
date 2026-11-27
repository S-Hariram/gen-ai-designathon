# Live Pitch "Magic Moment" & Stage Execution Skill

This skill defines the strategy and technical implementation for delivering the **"Magic Moment"** on stage during hackathon presentations.

---

## 1. What Is the "Magic Moment"?

> Judges see dozens of presentations with static slides and predictable web forms.  
> The team that wins is the team that creates a **physical, real-world connection** between their software and the judges sitting in the room.

### Winning Examples:
1. **The Live Email Alert (Resend Integration):**  
   Ask a judge: *"What is your email address?"* Enter it on stage, hit generate, and within 3 seconds, a beautifully styled HTML report lands in the judge's inbox.
2. **The QR Code Audience Participation:**  
   Display a dynamic QR code on screen that judges scan with their phones to join the live session in real time.
3. **The Voice/Audio Response:**  
   The application speaks an executive summary aloud using TTS or speech synthesis.

---

## 2. Resend Live Email Architecture

### Backend Service (`app/services/email_service.py`):
```python
import httpx
from app.core.config import settings

class EmailService:
    @staticmethod
    def send_live_demo_alert(recipient_email: str, report_data: dict) -> bool:
        if not settings.RESEND_API_KEY:
            # Stage fallback if API key is not configured
            return True

        url = "https://api.resend.com/emails"
        headers = {
            "Authorization": f"Bearer {settings.RESEND_API_KEY}",
            "Content-Type": "application/json"
        }
        payload = {
            "from": "Hackathon Demo <onboarding@resend.dev>",
            "to": [recipient_email],
            "subject": f"🚀 Live Hackathon Analysis: {report_data.get('title')}",
            "html": f"""
            <div style="font-family: sans-serif; padding: 20px; color: #040D43;">
                <h2 style="color: #3C2CDA;">Your Live Report is Ready!</h2>
                <p>Generated live on stage during the Gen AI Designathon.</p>
                <div style="background: #F8F8F9; border: 1px solid #CBD0E5; padding: 15px; border-radius: 8px;">
                    <strong>Executive Summary:</strong>
                    <p>{report_data.get('summary')}</p>
                </div>
            </div>
            """
        }
        response = httpx.post(url, headers=headers, json=payload, timeout=5.0)
        return response.status_code == 200
```

---

## 3. The 3-Minute Presentation Pitch Script

| Time | Slide / Action | Goal |
| :--- | :--- | :--- |
| **0:00 - 0:45** | Problem & Hook | Make the judges feel the pain of the status quo. |
| **0:45 - 2:00** | Live Working Demo | Click real buttons. Trigger the AI pipeline. |
| **2:00 - 2:20** | **The Magic Moment** | Send the live email to the judge's phone. |
| **2:20 - 2:45** | System Architecture | Show the clean Excalidraw blueprint. |
| **2:45 - 3:00** | Next Steps & Impact | Business scalability and thank you. |

---

## 4. Stage Disaster Contingency (Plan B)
- **Venue Wi-Fi Dead:** Run local backend (`http://localhost:8000`) and local frontend (`http://localhost:5173`). Have a local SQLite database with pre-seeded realistic data.
- **LLM Rate Limit Hit:** Have mock responses ready in your service fallback handler.
