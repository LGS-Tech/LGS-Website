export interface DemoRequest {
  name: string;
  email: string;
  organisation: string;
  comments?: string;
}

export const DEMO_INBOX = 'info@lgstech.co';
export const DEMO_SEND_ERROR = 'We could not confirm that your request was sent. Please try again or email your request below.';

/** Opens a draft only: the visitor must send it from their email app. */
export function demoRequestEmailLink(request: DemoRequest): string {
  const body = [
    `Name: ${request.name.trim()}`,
    `Email: ${request.email.trim()}`,
    `Organisation: ${request.organisation.trim()}`,
    '',
    `Comments: ${request.comments?.trim() || '(none)'}`,
  ].join('\n');
  return `mailto:${DEMO_INBOX}?subject=${encodeURIComponent('LGS demo request')}&body=${encodeURIComponent(body)}`;
}

/** FormSubmit must be activated by the sales inbox owner before delivery works. */
export async function sendDemoRequest(request: DemoRequest): Promise<void> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${DEMO_INBOX}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        name: request.name.trim(),
        email: request.email.trim(),
        organisation: request.organisation.trim(),
        comments: request.comments?.trim() || '',
        _subject: 'LGS demo request',
        _template: 'table',
        _replyto: request.email.trim(),
        _captcha: 'false',
      }),
    });
    const body: unknown = await response.json();
    // HTTP 200 alone doesn't confirm acceptance (activation/rejection can use 200).
    if (!response.ok || !body || typeof body !== 'object' ||
      !('success' in body) || (body.success !== true && body.success !== 'true')) {
      throw new Error(DEMO_SEND_ERROR);
    }
  } catch {
    throw new Error(DEMO_SEND_ERROR);
  } finally {
    clearTimeout(timeout);
  }
}
