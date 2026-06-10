# AI Advertising Agent

פרויקט Node.js + Express שמקבל פרטים מהמשתמש, יוצר פרסומת עם Gemini AI, שומר היסטוריה לפי USER_ID ושולח את הפרסומת למייל בעזרת Brevo.

## התקנה

```bash
npm install
```

## הגדרת ENV

צור קובץ בשם `.env` לפי הדוגמה הזאת:

```env
PORT=3001
GEMINI_API_KEY=your_gemini_api_key_here
BREVO_API_KEY=your_brevo_api_key_here
SENDER_EMAIL=your_verified_sender_email@example.com
SENDER_NAME=AI Advertising Agent
```

## הרצה

```bash
npm start
```

## בדיקה ב־Postman / Thunder Client

Route:

```http
POST http://localhost:3001/ai_agent
```

Body JSON:

```json
{
  "PROMPT": "חדר כושר חדש לנוער עם מאמנים מקצועיים",
  "GENERE": "שיווקי",
  "EMAIL": "test@gmail.com",
  "USER_ID": "123"
}
```

## מה הפרויקט עושה

- מקים שרת Express על פורט 3001
- מקבל JSON ב־Body
- יוצר פרסומת בעזרת Gemini AI
- מגביל את הפרסומת ל־25 מילים
- שומר עד 20 פרומפטים אחרונים לכל USER_ID
- שולח את הפרסומת למייל בעזרת Brevo
- מתאים ל־GitHub ו־Vercel
