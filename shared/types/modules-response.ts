import { LearningModule } from './learning-module';
import { ProgressStats } from './progress-stats';

export interface ModulesResponse {
  modules: LearningModule[];
  progress: ProgressStats;
}
