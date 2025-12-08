import { Test, TestingModule } from '@nestjs/testing';
import { LearningModulesController } from './learning-modules.controller';
import { LearningModulesService } from './learning-modules.service';

describe('LearningModulesController', () => {
  let controller: LearningModulesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LearningModulesController],
      providers: [LearningModulesService],
    }).compile();

    controller = module.get<LearningModulesController>(LearningModulesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
