import { Controller, Get, UseGuards, Req, NotFoundException, BadRequestException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import oracledb from 'oracledb';

@ApiTags('matching')
@Controller('matching')
export class MatchingController {

  @UseGuards(AuthGuard('jwt'))
  @Get()
  @ApiOperation({ summary: 'Find study group matches for the current user' })
  @ApiResponse({ status: 200, description: 'List of matched users with scores' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 400, description: 'Failed to find matches' })
  async findMatches(@Req() req: any) {
    const userId = req.user.id;
    let connection;

    try {
      connection = await oracledb.getConnection();

      const currentUserRes = await connection.execute(
        `SELECT id, program, year, location FROM users WHERE id = :id`,
        [userId],
        { outFormat: oracledb.OUT_FORMAT_OBJECT }
      );

      const currentUser = currentUserRes.rows?.[0];
      if (!currentUser) {
        throw new NotFoundException('User not found');
      }

      const usersRes = await connection.execute(
        `SELECT id, program, year, location FROM users WHERE id!= :id`,
        [userId],
        { outFormat: oracledb.OUT_FORMAT_OBJECT }
      );

      const users = usersRes.rows || [];

      const matches = users
        .map((user: any) => {
          let score = 0;
          if (user.PROGRAM === currentUser.PROGRAM) score += 50;
          if (user.YEAR === currentUser.YEAR) score += 30;
          if (user.LOCATION === currentUser.LOCATION) score += 20;
          return score >= 50 ? { user, score } : null;
        })
        .filter(Boolean)
        .sort((a: any, b: any) => b.score - a.score);

      return { matches };

    } catch (error) {
      console.error(error);
      throw new BadRequestException('Failed to find matches');
    } finally {
      if (connection) {
        try {
          await connection.close();
        } catch (err) {
          console.error('Error closing connection:', err);
        }
      }
    }
  }
}
