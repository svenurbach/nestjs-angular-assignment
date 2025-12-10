import { Injectable } from '@nestjs/common';
import { LearningModule } from '../../../shared/types/learning-module';
import { ProgressStats } from '../../../shared/types/progress-stats';
import { LEARNING_MODULES_DATA } from './learning-modules.data';
import { LearningProgressService } from './learning-progress.service';

@Injectable()
export class LearningModulesService {
  private modules: LearningModule[] = [...LEARNING_MODULES_DATA];

  constructor(private readonly progressService: LearningProgressService) {}

  findAll(category?: string): LearningModule[] {
    if (!category) {
      return this.modules;
    }

    return this.modules.filter((module) => module.category === category);
  }

  findAllWithProgress(category?: string): {
    modules: LearningModule[];
    progress: ProgressStats;
  } {
    const modules = this.findAll(category);
    const progress = this.progressService.calculateProgress(modules);

    return {
      modules,
      progress,
    };
  }

  updateCompleted(id: string, completed: boolean): LearningModule | null {
    const module = this.modules.find((m) => m.id === id);

    if (!module) {
      return null;
    }

    module.completed = completed;
    return module;
  }
}
