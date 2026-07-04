import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Profile } from './entities/profile.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProfileService {

  constructor(
    @InjectRepository(Profile)
    private readonly profileRepository: Repository<Profile>,
  ) { }

  async create(createProfileDto: CreateProfileDto): Promise<Profile> {
    try {
      return await this.profileRepository.save(createProfileDto);
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async findAll(): Promise<Profile[]> {
    return await this.profileRepository.find(
      {
        relations: { user: true }
      }
    );
  }

  async findOne(id: number): Promise<Profile> {
    const profile = await this.profileRepository.findOne(
      {
        relations: { user: true },
        where: { id }
      })
    if (!profile) {
      throw new BadRequestException("Profile not found")
    }
    return profile;
  }

  async update(id: number, updateProfileDto: UpdateProfileDto): Promise<Profile> {
    try {
      const profile = await this.profileRepository.findOne({ where: { id } })
      if (!profile) {
        throw new BadRequestException("Profile not found")
      }
      return await this.profileRepository.update(id, updateProfileDto) as any;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async remove(id: number): Promise<Profile> {
    try {
      const profile = await this.profileRepository.findOne({ where: { id } })
      if (!profile) {
        throw new BadRequestException("Profile not found")
      }
      return await this.profileRepository.remove(profile);
    } catch (error) {
      console.log(error);
      return error;
    }
  }
}
