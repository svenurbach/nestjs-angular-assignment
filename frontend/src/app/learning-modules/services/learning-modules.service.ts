import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProgressStats } from '../../../../../shared/types/progress-stats';
import { LearningModule } from '../../../../../shared/types/learning-module';

@Injectable({ providedIn: 'root' })
export class LearningModulesService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/api/modules';

  getModules() {
    return this.http.get<{ modules: LearningModule[], progress: ProgressStats }>(this.baseUrl);
  }

  toggleCompletion(id: string, completed: boolean) {
    return this.http.patch<LearningModule>(`${this.baseUrl}/${id}`, { completed });
  }
}
