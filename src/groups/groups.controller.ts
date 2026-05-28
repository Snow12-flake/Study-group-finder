import { Controller, Post, Get, Param, Put, Delete, Body } from '@nestjs/common';
import { GroupsService } from './groups.service';
import { createGroupDto } from './dto/create-group.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';

@ApiTags('groups')
@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new group' })
  @ApiBody({ type: createGroupDto })
  @ApiResponse({ status: 201, description: 'Group created successfully' })
  create(@Body() createGroupDto: createGroupDto) {
    return this.groupsService.create(createGroupDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all groups' })
  @ApiResponse({ status: 200, description: 'List of groups' })
  findAll() {
    return this.groupsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a group by ID' })
  @ApiResponse({ status: 200, description: 'Group found' })
  @ApiResponse({ status: 404, description: 'Group not found' })
  findOne(@Param('id') id: string) {
    return this.groupsService.findOne(Number(id));
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a group by ID' })
  @ApiBody({ type: createGroupDto })
  @ApiResponse({ status: 200, description: 'Group updated successfully' })
  update(
    @Param('id') id: string,
    @Body() updateData: createGroupDto,
  ) {
    return this.groupsService.update(Number(id), updateData);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a group by ID' })
  @ApiResponse({ status: 200, description: 'Group deleted successfully' })
  remove(@Param('id') id: string) {
    return this.groupsService.remove(Number(id));
  }
}
