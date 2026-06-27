import { Injectable } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
@Injectable()
export class CatsService2 {
    private readonly cats: CreateCatDto[] =
        [
            { id: 1, name: "black", age: 1, breed: "cat" },
            { id: 2, name: "white", age: 2, breed: "cat" },
            { id: 3, name: "yellow", age: 3, breed: "cat" }
        ];

    getAllCats() {
        return this.cats;
    }

    getCatById(id: number) {
        const foundCat = this.cats.find(cat => cat.id === id);
        if (foundCat) {
            return foundCat;
        }
        else {
            return "not found";
        }
    }

    addCat(createCatDto: CreateCatDto) {
        const lastId = this.cats.length + 1;
        this.cats.push({ id: lastId, ...createCatDto });
        return this.cats;
    }

    updateCat(id: number, updateCatDto: UpdateCatDto) {
        const catIndex = this.cats.findIndex(cat => cat.id === id);
        if (catIndex !== -1) {
            this.cats[catIndex] = { ...this.cats[catIndex], ...updateCatDto };
        }
        else {
            return "not found";
        }
        return this.cats;
    }

    deleteCat(id: number) {
        const catIndex = this.cats.findIndex(cat => cat.id === id);
        if (catIndex !== -1) {
            this.cats.splice(catIndex, 1);
        }
        else {
            return "not found";
        }
        return this.cats;
    }
}
