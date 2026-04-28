-- DropForeignKey
ALTER TABLE `Log` DROP FOREIGN KEY `Log_orgId_fkey`;

-- DropForeignKey
ALTER TABLE `session` DROP FOREIGN KEY `session_orgId_fkey`;

-- DropIndex
DROP INDEX `Log_orgId_fkey` ON `Log`;

-- DropIndex
DROP INDEX `session_orgId_fkey` ON `session`;

-- AddForeignKey
ALTER TABLE `session` ADD CONSTRAINT `session_orgId_fkey` FOREIGN KEY (`orgId`) REFERENCES `Org`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Log` ADD CONSTRAINT `Log_orgId_fkey` FOREIGN KEY (`orgId`) REFERENCES `Org`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
