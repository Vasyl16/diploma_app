import { StringValue } from 'ms';

export type Config = {
	app: AppConfig;
	database: DatabaseConfig;
	jwt: JwtConfig;
	email: EmailConfig;
};

export type AppConfig = {
	port: number;
};

export type DatabaseConfig = {
	url: string;
};

export type JwtConfig = {
	accessSecret: string;
	refreshSecret: string;
	accessExpiresIn: StringValue;
	refreshExpiresIn: StringValue;
};

export type EmailConfig = {
	emailFrom: string;
	emailToken: string;
};
