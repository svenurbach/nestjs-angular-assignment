import { Test, TestingModule } from '@nestjs/testing';
import { LearningModulesService } from './learning-modules.service';
import { LearningProgressService } from './learning-progress.service';

describe('LearningModulesService', () => {
  let service: LearningModulesService;
  let progressService: LearningProgressService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LearningModulesService, LearningProgressService],
    }).compile();

    service = module.get<LearningModulesService>(LearningModulesService);
    progressService = module.get<LearningProgressService>(LearningProgressService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
