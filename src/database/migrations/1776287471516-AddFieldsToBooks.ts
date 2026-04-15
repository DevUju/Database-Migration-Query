import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddFieldsToBooks1713200000004 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns('books', [
      new TableColumn({
        name: 'author',
        type: 'varchar',
        isNullable: false,
      }),
      new TableColumn({
        name: 'published_year',
        type: 'int',
        isNullable: true,
      }),
    ]);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('books', 'author');
    await queryRunner.dropColumn('books', 'published_year');
  }
}
