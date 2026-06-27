import { IsInt, IsNotEmpty, IsString, MinLength, validateOrReject } from "class-validator";
import { BeforeInsert, BeforeUpdate, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('cats')
export class Cat {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: false, length: 255 })
    @IsString({ message: "name must be string" })
    @IsNotEmpty({ message: "name is required" })
    name: string;

    @Column({ nullable: false })
    @IsInt({ message: "age must be integer" })
    @IsNotEmpty({ message: "age is required" })
    age: number;

    @Column({ nullable: false })
    breed: string;

    @BeforeInsert()
    @BeforeUpdate()
    async validate() {
        await validateOrReject(this);
    }
}