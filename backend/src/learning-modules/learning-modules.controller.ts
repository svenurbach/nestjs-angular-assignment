import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  NotFoundException,
  Query,
} from '@nestjs/common';
import { LearningModulesService } from './learning-modules.service';
import { UpdateCompletedDto } from './dto/update-completed.dto';

@Controller('modules')
export class LearningModulesController {
  constructor(
    private readonly learningModulesService: LearningModulesService,
  ) {}

  @Get()
  findAll(@Query('category') category?: string) {
    return this.learningModulesService.findAllWithProgress(category);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDto: UpdateCompletedDto) {
    const updatedModule = this.learningModulesService.updateCompleted(
      id,
      updateDto.completed,
    );

    if (!updatedModule) {
      throw new NotFoundException(`Module with ID "${id}" not found`);
    }

    return updatedModule;
  }
}
