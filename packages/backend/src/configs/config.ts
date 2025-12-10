import { Config } from './config.type';
import { StringValue } from 'ms';

export default (): Config => ({
	app: {
		port: parseInt(process.env.APP_PORT as string) || 3030,
	},

	database: {
		url: (process.env.DATABASE_URL as string) || '',
	},

	jwt: {
		accessSecret: process.env.JWT_ACCESS_SECRET as string,
		refreshSecret: process.env.JWT_REFRESH_SECRET as string,
		accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN as StringValue,
		refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN as StringValue,
	},

	email: {
		emailFrom: process.env.SMTP_EMAIL as string,
		emailToken: process.env.SMTP_PASSWORD as string,
	},
});
