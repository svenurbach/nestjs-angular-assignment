import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LearningModulesModule } from './learning-modules/learning-modules.module';

@Module({
  imports: [LearningModulesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
