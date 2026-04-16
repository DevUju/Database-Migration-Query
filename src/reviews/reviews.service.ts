import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class ReviewsService {
  constructor(private dataSource: DataSource) {}

  async getReviewsWithUsersAndBooks() {
    return this.dataSource
      .createQueryBuilder()
      .select([
        'user.name AS user_name',
        'book.title AS book_title',
        'review.rating AS rating',
        'review.comment AS comment',
      ])
      .from('reviews', 'review')
      .innerJoin('users', 'user', 'user.id = review.user_id')
      .innerJoin('books', 'book', 'book.id = review.book_id')
      .getRawMany();
  }

  async getBooksWithReviewCount() {
    return this.dataSource
      .createQueryBuilder()
      .select(['book.title AS title', 'book.author AS author'])
      .addSelect('COUNT(review.id)', 'review_count')
      .from('books', 'book')
      .leftJoin('reviews', 'review', 'review.book_id = book.id')
      .groupBy('book.id')
      .getRawMany();
  }
}
