import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LearningModulesService } from './learning-modules.service';
import { CreateLearningModuleDto } from './dto/create-learning-module.dto';
import { UpdateLearningModuleDto } from './dto/update-learning-module.dto';

@Controller('modules')
export class LearningModulesController {
  constructor(private readonly learningModulesService: LearningModulesService) {}

  @Post()
  create(@Body() createLearningModuleDto: CreateLearningModuleDto) {
    return this.learningModulesService.create(createLearningModuleDto);
  }

  @Get()
  findAll() {
    return this.learningModulesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.learningModulesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLearningModuleDto: UpdateLearningModuleDto) {
    return this.learningModulesService.update(+id, updateLearningModuleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.learningModulesService.remove(+id);
  }
}
