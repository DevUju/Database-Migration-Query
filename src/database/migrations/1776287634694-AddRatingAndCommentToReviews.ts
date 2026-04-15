import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddRatingAndCommentToReviews1713200000005 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns('reviews', [
      new TableColumn({
        name: 'rating',
        type: 'int',
        isNullable: false,
      }),
      new TableColumn({
        name: 'comment',
        type: 'text',
        isNullable: true,
      }),
    ]);

    await queryRunner.query(`
      ALTER TABLE reviews
      ADD CONSTRAINT rating_check CHECK (rating BETWEEN 1 AND 5)
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE reviews DROP CONSTRAINT rating_check
    `);

    await queryRunner.dropColumn('reviews', 'rating');
    await queryRunner.dropColumn('reviews', 'comment');
  }
}
