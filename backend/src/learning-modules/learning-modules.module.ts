import { Module } from '@nestjs/common';
import { LearningModulesService } from './learning-modules.service';
import { LearningModulesController } from './learning-modules.controller';
import { LearningProgressService } from './learning-progress.service';

@Module({
  controllers: [LearningModulesController],
  providers: [LearningModulesService, LearningProgressService],
})
export class LearningModulesModule {}
