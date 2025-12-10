import { Injectable } from '@nestjs/common';
import { LearningModule } from '../../../shared/types/learning-module';
import { ProgressStats } from '../../../shared/types/progress-stats';

@Injectable()
export class LearningProgressService {
  /**
   * Calculates progress statistics from an array of learning modules.
   *
   * @param modules - Array of learning modules to calculate statistics for
   * @returns Progress statistics including total, completed count and percentage
   */
  calculateProgress(modules: LearningModule[]): ProgressStats {
    const totalModules = modules.length;
    const completedModules = modules.filter(
      (module) => module.completed,
    ).length;
    const completionPercentage =
      totalModules > 0
        ? Math.round((completedModules / totalModules) * 100)
        : 0;

    return {
      totalModules,
      completedModules,
      completionPercentage,
    };
  }
}
