/*
  Warnings:

  - Added the required column `weight` to the `Workout` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `workout` ADD COLUMN `weight` INTEGER NOT NULL;
