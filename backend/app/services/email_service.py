import httpx
from typing import Optional, Dict, Any
from app.core.config import settings

class EmailService:
    """
    Email service integrating with Resend for the live presentation 'Magic Moment'.
    Features graceful fallback when running in offline or sandbox demo mode.
    """
    @staticmethod
    def send_live_demo_alert(recipient_email: str, subject: str, report_data: Dict[str, Any]) -> bool:
        if not settings.RESEND_API_KEY:
            # Fallback mock for local development and offline stage safety
            print(f"[DEMO SIMULATION] Email sent to {recipient_email}: {subject}")
            return True

        url = "https://api.resend.com/emails"
        headers = {
            "Authorization": f"Bearer {settings.RESEND_API_KEY}",
            "Content-Type": "application/json"
        }
        
        summary = report_data.get("summary", "Analysis completed successfully.")
        title = report_data.get("title", "Hackathon Live Intelligence Report")

        payload = {
            "from": "GenAI Hackathon Demo <onboarding@resend.dev>",
            "to": [recipient_email],
            "subject": f"🚀 {subject}",
            "html": f"""
            <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 24px; color: #040D43; background: #F4EFF2;">
                <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 8px; border: 1px solid #CBD0E5; padding: 24px;">
                    <div style="border-bottom: 2px solid #3C2CDA; padding-bottom: 12px; margin-bottom: 16px;">
                        <h2 style="color: #3C2CDA; margin: 0;">{title}</h2>
                        <span style="font-size: 12px; color: #535983;">Live Stage Generation &bull; Gen AI Designathon</span>
                    </div>
                    <div style="background: #F8F8F9; border-left: 4px solid #14CBDE; padding: 14px; border-radius: 4px; margin: 16px 0;">
                        <h4 style="margin: 0 0 8px 0; color: #07125E;">Executive Findings:</h4>
                        <p style="margin: 0; font-size: 14px; line-height: 1.5; color: #040D43;">{summary}</p>
                    </div>
                    <p style="font-size: 12px; color: #8088A7; margin-top: 24px;">
                        Engineered with FastAPI, React, and Resend &bull; Powered by Hexaware Brand Standards
                    </p>
                </div>
            </div>
            """
        }
        
        try:
            with httpx.Client(timeout=6.0) as client:
                res = client.post(url, headers=headers, json=payload)
                return res.status_code in (200, 201)
        except Exception as e:
            print(f"[Email Error]: {e}")
            return False
