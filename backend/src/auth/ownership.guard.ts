import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';

@Injectable()
export class OwnershipGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const requestingUserId = request.user?.id;
    const targetUserId = Number(request.params.userId ?? request.params.id);

    if (!requestingUserId || requestingUserId !== targetUserId) {
      throw new ForbiddenException('Access denied');
    }
    return true;
  }
}
