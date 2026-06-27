import { IsEmail, IsNotEmpty, IsString, validateOrReject } from "class-validator";
import { Profile } from "src/profile/entities/profile.entity";
import { BeforeInsert, BeforeUpdate, Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import * as bcrypt from 'bcrypt';

@Entity("users")
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: false })
    @IsString({ message: 'name is string' })
    @IsNotEmpty({ message: 'name is required' })
    name: string;

    @Column({ nullable: false, unique: true })
    @IsEmail({}, { message: 'email is invalid' })
    @IsNotEmpty({ message: 'email is required' })
    email: string;

    @Column({ nullable: false })
    @IsString({ message: 'password is string' })
    @IsNotEmpty({ message: 'password is required' })
    password: string;

    @Column({ nullable: true })
    phone: string;

    @OneToOne(() => Profile, (profile) => profile.user, { cascade: true, nullable: true })
    @JoinColumn({ name: 'profile_id' }) //Forigen key to profile table
    profile: Profile


    @Column({ nullable: false, default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @Column({ nullable: false, default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updatedAt: Date;

    @BeforeInsert()
    async hashPassword() {
        if (this.password) {
            const salt: string = await bcrypt.genSalt();
            this.password = await bcrypt.hash(this.password, salt);
        }
    }

    @BeforeUpdate()
    async hashPasswordOnUpdate() {
        if (this.password) {
            const salt: string = await bcrypt.genSalt();
            this.password = await bcrypt.hash(this.password, salt);
        }
    }

    async validate() {
        await validateOrReject(this);
    }
}
