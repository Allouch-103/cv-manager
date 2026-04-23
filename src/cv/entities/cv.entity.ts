import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  ManyToOne, 
  ManyToMany, 
  JoinTable 
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Skill } from '../../skill/entities/skill.entity';

@Entity()
export class Cv {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  firstname: string;

  @Column()
  age: number;

  @Column()
  cin: string;

  @Column()
  job: string;

  // Path to profile image
  @Column({ nullable: true })
  path: string;

  // ManyToOne: Many CVs belong to one User
  // { eager: false } means user data won't be loaded automatically
  @ManyToOne(() => User, (user) => user.cvs, { eager: false })
  user: User;

  // ManyToMany: CV has many skills, skills have many CVs
  // @JoinTable() - this is the "owning" side, creates the junction table
  @ManyToMany(() => Skill, (skill) => skill.cvs, { eager: true })
  @JoinTable() // Creates cv_skill_skill junction table
  skills: Skill[];
}