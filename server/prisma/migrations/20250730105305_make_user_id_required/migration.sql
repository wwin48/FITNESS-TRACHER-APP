/*
  Warnings:

  - Made the column `userId` on table `workout` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `workout` DROP FOREIGN KEY `Workout_userId_fkey`;

-- DropIndex
DROP INDEX `Workout_userId_fkey` ON `workout`;

-- AlterTable
ALTER TABLE `workout` MODIFY `userId` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `Workout` ADD CONSTRAINT `Workout_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
