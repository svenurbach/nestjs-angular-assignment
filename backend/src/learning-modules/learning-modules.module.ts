import { Module } from '@nestjs/common';
import { LearningModulesService } from './learning-modules.service';
import { LearningModulesController } from './learning-modules.controller';

@Module({
  controllers: [LearningModulesController],
  providers: [LearningModulesService],
})
export class LearningModulesModule {}
