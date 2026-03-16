import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OwnershipGuard } from '../auth/ownership.guard';

@UseGuards(JwtAuthGuard, OwnershipGuard)
@Controller('users/:userId')
export class UsersController {
  constructor(private users: UsersService) {}

  @Get()   findOne(@Param('userId') id: string) { return this.users.findOne(Number(id)); }
  @Patch() update(@Param('userId') id: string, @Body() dto: UpdateUserDto) { return this.users.update(Number(id), dto); }
}
