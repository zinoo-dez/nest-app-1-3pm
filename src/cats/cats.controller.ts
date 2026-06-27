import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';

@Controller('cats')
export class CatsController {
    constructor(private catsService: CatsService) { }
    @Post()
    createCat(@Body() createCatDto: CreateCatDto) {
        return this.catsService.addCat(createCatDto);
    }

    @Get(':id')
    async getCatById(@Param('id', ParseIntPipe) id: number) {
        return this.catsService.getCatById(id);
    }

    @Get("/")
    async getAllCats() {
        return this.catsService.getAllCats();
    }

    @Put(':id')
    updateCat(@Param('id', ParseIntPipe) id: number, @Body() updateCatDto: UpdateCatDto) {
        return this.catsService.updateCat(id, updateCatDto);
    }

    @Delete(':id')
    deleteCat(@Param('id', ParseIntPipe) id: number) {
        return this.catsService.deleteCat(id);
    }

}
