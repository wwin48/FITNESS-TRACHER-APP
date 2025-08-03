/*
  Warnings:

  - You are about to drop the column `userId` on the `workout` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `workout` DROP FOREIGN KEY `Workout_userId_fkey`;

-- DropIndex
DROP INDEX `Workout_userId_fkey` ON `workout`;

-- AlterTable
ALTER TABLE `workout` DROP COLUMN `userId`;
