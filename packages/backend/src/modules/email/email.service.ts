import { Config, EmailConfig } from '@/configs/config.type';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer, { Transporter } from 'nodemailer';

@Injectable()
export class EmailService {
	private transporter: Transporter;
	private fromEmail: string;

	constructor(private readonly configService: ConfigService<Config>) {
		const emailConfig = this.configService.get('email') as EmailConfig;
		const smtpEmail = emailConfig.emailFrom;
		const smtpPassword = emailConfig.emailToken;

		if (!smtpEmail) {
			throw new Error('SMTP_EMAIL is missing');
		}
		if (!smtpPassword) {
			throw new Error('SMTP_PASSWORD is missing');
		}

		this.fromEmail = smtpEmail;

		this.transporter = nodemailer.createTransport({
			service: 'gmail',
			auth: {
				user: smtpEmail,
				pass: smtpPassword,
			},
		});
	}

	async sendEmail(to: string, subject: string, html: string, text?: string) {
		const mailOptions = {
			from: this.fromEmail,
			to: to,
			subject: subject,
			html: html,
			text: text ?? '',
		};

		try {
			const response = await this.transporter.sendMail(mailOptions);
			return response;
		} catch (error) {
			console.error('Nodemailer error:', error);
			throw error;
		}
	}
}
