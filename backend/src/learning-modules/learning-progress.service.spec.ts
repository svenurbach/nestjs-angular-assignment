import { Test, TestingModule } from '@nestjs/testing';
import { LearningProgressService } from './learning-progress.service';
import { LearningModule } from '../../../shared/types/learning-module';

describe('LearningProgressService', () => {
  let service: LearningProgressService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LearningProgressService],
    }).compile();

    service = module.get<LearningProgressService>(LearningProgressService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should calculate progress correctly with completed modules', () => {
    const modules: LearningModule[] = [
      {
        id: '1',
        title: 'Module 1',
        category: 'AI',
        estimatedMinutes: 30,
        completed: true,
      },
      {
        id: '2',
        title: 'Module 2',
        category: 'AI',
        estimatedMinutes: 45,
        completed: true,
      },
      {
        id: '3',
        title: 'Module 3',
        category: 'AI',
        estimatedMinutes: 60,
        completed: false,
      },
    ];

    const result = service.calculateProgress(modules);

    expect(result.totalModules).toBe(3);
    expect(result.completedModules).toBe(2);
    expect(result.completionPercentage).toBe(67);
  });

  it('should return 0% for empty modules array', () => {
    const result = service.calculateProgress([]);

    expect(result.totalModules).toBe(0);
    expect(result.completedModules).toBe(0);
    expect(result.completionPercentage).toBe(0);
  });

  it('should return 100% when all modules are completed', () => {
    const modules: LearningModule[] = [
      {
        id: '1',
        title: 'Module 1',
        category: 'AI',
        estimatedMinutes: 30,
        completed: true,
      },
      {
        id: '2',
        title: 'Module 2',
        category: 'AI',
        estimatedMinutes: 45,
        completed: true,
      },
      {
        id: '3',
        title: 'Module 3',
        category: 'AI',
        estimatedMinutes: 60,
        completed: true,
      },
    ];

    const result = service.calculateProgress(modules);

    expect(result.completionPercentage).toBe(100);
  });
});
