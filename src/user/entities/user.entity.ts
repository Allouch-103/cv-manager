import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  OneToMany 
} from 'typeorm';
import { Cv } from '../../cv/entities/cv.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  // 'unique: true' means no two users can have the same username
  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  // Role can be 'user' or 'admin'
  @Column({ default: 'user' })
  role: string;

  // OneToMany: One user has many CVs
  // () => Cv is the related entity
  // (cv) => cv.user is the field on Cv that references back to User
  @OneToMany(() => Cv, (cv) => cv.user)
  cvs: Cv[];
}