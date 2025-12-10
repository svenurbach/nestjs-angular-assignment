import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LearningModulesService } from './services/learning-modules.service';
import { LearningModule } from '../../../../shared/types/learning-module';
import { ProgressStats } from '../../../../shared/types/progress-stats';


@Component({
  selector: 'app-learning-modules',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './learning-modules.component.html',
})
export class LearningModulesComponent implements OnInit {
  private readonly api = inject(LearningModulesService);

  readonly modules = signal<LearningModule[]>([]);
  readonly categories = signal<string[]>([]);
  readonly progress = signal<ProgressStats>({ totalModules: 0, completedModules: 0, completionPercentage: 0 });
  readonly filter = signal<'all' | string>('all');
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly filteredModules = computed(() => {
    const selected = this.filter();
    return selected === 'all'
      ? this.modules()
      : this.modules().filter(m => m.category === selected);
  });

  ngOnInit(): void {
    this.loadModules();
  }

  loadModules(): void {
    this.loading.set(true);
    this.error.set(null);

    this.api.getModules().subscribe({
      next: ({ modules, progress }) => {
        this.modules.set(modules);
        this.categories.set([...new Set(modules.map(m => m.category))]);
        this.progress.set(progress);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Error loading modules');
      }
    });
  }

onToggle(module: LearningModule, event: Event): void {
  const checked = (event.target as HTMLInputElement).checked;
  const prevState = this.modules();

  this.modules.update(list =>
    list.map(m => (m.id === module.id ? { ...m, completed: checked } : m))
  );

  this.api.toggleCompletion(module.id, checked).subscribe({
    next: () => {
      this.loadModules();
    },
    error: () => {
      this.modules.set(prevState);
      this.error.set('Update failed. Please try again.');
    }
  });
}

  onFilterChange(category: string) {
    this.filter.set(category);
  }
}
