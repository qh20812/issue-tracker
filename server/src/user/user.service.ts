import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './entities/user.entity';
import { Model } from 'mongoose';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private model: Model<UserDocument>) {}

  findByEmail(email: string) {
    return this.model.findOne({ email }).lean();
  }

  create(email: string, passwordHash: string, roles: string[] = ['user']) {
    return this.model.create({ email, passwordHash, roles });
  }

  async findAll() {
    return this.model.find({}, { _id: 1, name: 1, email: 1 }).lean();
  }
}
