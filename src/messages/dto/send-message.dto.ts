import { ApiProperty } from '@nestjs/swagger';

export class SendMessageDto {
  @ApiProperty({ type: String, description: 'Receiver user ID' })
  receiver: string;

  @ApiProperty({ type: String, description: 'Message content' })
  content: string;

}
