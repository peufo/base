-- DropForeignKey
ALTER TABLE `session` DROP FOREIGN KEY `session_orgId_fkey`;

-- DropIndex
DROP INDEX `session_orgId_fkey` ON `session`;

-- AddForeignKey
ALTER TABLE `session` ADD CONSTRAINT `session_orgId_fkey` FOREIGN KEY (`orgId`) REFERENCES `Org`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
