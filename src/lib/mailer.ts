export interface MailPayload {
  to: string | string[];
  subject: string;
  text: string;
  replyTo?: string;
}

export interface MailResult {
  sent: boolean;
  dryRun: boolean;
  error?: string;
}

export function getEnv(key: string, locals?: App.Locals): string {
  const runtimeEnv = (locals as Record<string, any> | undefined)?.runtime?.env;
  if (runtimeEnv && typeof runtimeEnv[key] === 'string') {
    return runtimeEnv[key];
  }
  const metaEnv = (import.meta.env as Record<string, string | undefined>)[key];
  return metaEnv || '';
}

export async function sendMail(
  payload: MailPayload,
  locals?: App.Locals
): Promise<MailResult> {
  const apiKey = getEnv('RESEND_API_KEY', locals);
  const fromAddress =
    getEnv('MAIL_FROM', locals) || '株式会社シオガイ精機 <noreply@shiogai.co.jp>';

  if (!apiKey) {
    console.log('[MAIL DRY-RUN]', {
      from: fromAddress,
      to: payload.to,
      subject: payload.subject,
      preview: payload.text.slice(0, 120),
    });
    return { sent: true, dryRun: true };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: Array.isArray(payload.to) ? payload.to : [payload.to],
        subject: payload.subject,
        text: payload.text,
        reply_to: payload.replyTo,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('[MAIL ERROR]', res.status, errText);
      return { sent: false, dryRun: false, error: errText };
    }

    return { sent: true, dryRun: false };
  } catch (err) {
    console.error('[MAIL EXCEPTION]', err);
    return {
      sent: false,
      dryRun: false,
      error: err instanceof Error ? err.message : 'Unknown error',
    };
  }
}
