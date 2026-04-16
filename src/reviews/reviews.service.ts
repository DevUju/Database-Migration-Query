import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class ReviewsService {
  constructor(private dataSource: DataSource) {}

  /**
   * 🔥 QUERY 1: INNER JOIN
   * Get all reviews with user names and book titles
   */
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

  /**
   * 🔥 QUERY 2: LEFT JOIN + AGGREGATION
   * Get all books including those WITHOUT reviews
   * and count number of reviews per book
   */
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
