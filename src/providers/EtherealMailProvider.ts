import { IMailProvider } from './IMailProvider';
import { getMailClient } from '../lib/mail';

export class EtherealMailProvider implements IMailProvider {
  async send(to: string, subject: string, body: string): Promise<void> {
    const transporter = await getMailClient();

    await transporter.sendMail({
      to,
      subject,
      text: body
    });
  }
}
