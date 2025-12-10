import { Test, TestingModule } from '@nestjs/testing';
import { LearningModulesController } from './learning-modules.controller';
import { LearningModulesService } from './learning-modules.service';
import { LearningProgressService } from './learning-progress.service';

describe('LearningModulesController', () => {
  let controller: LearningModulesController;
  let service: LearningModulesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LearningModulesController],
      providers: [LearningModulesService, LearningProgressService],
    }).compile();

    controller = module.get<LearningModulesController>(LearningModulesController);
    service = module.get<LearningModulesService>(LearningModulesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
