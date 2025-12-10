/*
  Warnings:

  - You are about to drop the `EmailVerification` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `verification` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "EmailVerification" DROP CONSTRAINT "EmailVerification_userId_fkey";

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "verification" INTEGER NOT NULL;

-- DropTable
DROP TABLE "EmailVerification";
