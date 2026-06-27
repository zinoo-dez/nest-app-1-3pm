import { Injectable } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { Repository } from 'typeorm';
import { Cat } from './entities/cats.entity';
import { InjectRepository } from '@nestjs/typeorm';
@Injectable()
export class CatsService {
    constructor(
        @InjectRepository(Cat)
        private readonly catsRepository: Repository<Cat>
    ) { }

    async getAllCats() {
        return await this.catsRepository.find();
    }

    async getCatById(id: number) {
        const foundCat = await this.catsRepository.findOne({ where: { id: id } });
        if (foundCat) {
            return foundCat;
        }
        else {
            return "not found";
        }
    }

    async addCat(createCatDto: CreateCatDto) {
        return this.catsRepository.save(createCatDto);
    }

    async updateCat(id: number, updateCatDto: UpdateCatDto) {
        const catIndex = await this.catsRepository.findOne({ where: { id: id } });
        if (catIndex) {
            this.catsRepository.update(id, updateCatDto);
        }
        else {
            return "not found";
        }
        return this.catsRepository.find();
    }

    async deleteCat(id: number) {
        const catIndex = await this.catsRepository.findOne({ where: { id: id } });
        if (catIndex) {
            this.catsRepository.delete(id);
        }
        else {
            return "not found";
        }
        return this.catsRepository.find();
    }
}
