/*
  Warnings:

  - You are about to drop the column `stripeSubscription` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `subscriptionActive` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `subscriptionTier` on the `Profile` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Profile_stripeSubscription_key";

-- AlterTable
ALTER TABLE "Profile" DROP COLUMN "stripeSubscription",
DROP COLUMN "subscriptionActive",
DROP COLUMN "subscriptionTier";
