import { getDb } from '../utils/db';
import { Course as CourseType } from '../types';
import { ObjectId } from 'mongodb';

export class CourseModel {
  static async create(course: Omit<CourseType, '_id' | 'createdAt'>): Promise<CourseType> {
    const db = await getDb();
    const result = await db.collection('courses').insertOne({
      ...course,
      createdAt: new Date(),
    });
    return { ...course, _id: result.insertedId.toString() };
  }

  static async findAll(): Promise<CourseType[]> {
    const db = await getDb();
    const courses = await db.collection('courses').find({}).toArray();
    return courses.map(c => ({ ...c, _id: c._id.toString() })) as CourseType[];
  }

  static async findById(id: string): Promise<CourseType | null> {
    const db = await getDb();
    const course = await db.collection('courses').findOne({ _id: new ObjectId(id) });
    if (!course) return null;
    return { ...course, _id: course._id.toString() } as CourseType;
  }
}

