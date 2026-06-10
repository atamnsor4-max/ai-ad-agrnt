import SibApiV3Sdk from "sib-api-v3-sdk";

export async function sendAdvertisementEmail(toEmail, advertisementText) {
  if (!process.env.BREVO_API_KEY) {
    throw new Error("Missing BREVO_API_KEY in .env file");
  }

  if (!process.env.SENDER_EMAIL) {
    throw new Error("Missing SENDER_EMAIL in .env file");
  }

  const client = SibApiV3Sdk.ApiClient.instance;
  const apiKey = client.authentications["api-key"];

  apiKey.apiKey = process.env.BREVO_API_KEY;

  const emailApi = new SibApiV3Sdk.TransactionalEmailsApi();

  const email = new SibApiV3Sdk.SendSmtpEmail();

  email.sender = {
    name: process.env.SENDER_NAME || "AI Advertising Agent",
    email: process.env.SENDER_EMAIL,
  };

  email.to = [
    {
      email: toEmail,
    },
  ];

  email.subject = "Your New Advertisement Is Ready!";

  email.textContent = advertisementText;

  email.htmlContent = `
    <html>
      <body style="font-family: Arial, sans-serif;">
        <h2>Your New Advertisement Is Ready!</h2>
        <p>${advertisementText}</p>
      </body>
    </html>
  `;

  const result = await emailApi.sendTransacEmail(email);

  return result;
}