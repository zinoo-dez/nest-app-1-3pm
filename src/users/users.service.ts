import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }

  async create(createUserDto: CreateUserDto): Promise<User> {
    try {
      const { email } = createUserDto
      const user = await this.userRepository.findOne({ where: { email } })
      if (user) {
        throw new BadRequestException("User already exists")
      }
      return await this.userRepository.save(createUserDto);
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async findAll(): Promise<User[]> {
    return await this.userRepository.find({
      relations: { profile: true }
    });
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne(
      {
        relations: { profile: true },
        where: { id }
      })
    if (!user) {
      throw new BadRequestException("User not found")
    }
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    try {
      const user = await this.userRepository.findOne({ where: { id } })
      if (!user) {
        throw new BadRequestException("User not found")
      }
      return await this.userRepository.update(id, updateUserDto) as any;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      const user = await this.userRepository.findOne({
        where: { id },
        relations: { profile: true }
      })
      if (!user) {
        throw new BadRequestException("User not found")
      }
      await this.userRepository.remove(user)
    } catch (error) {
      console.log(error);
      return error;
    }
  }
}
