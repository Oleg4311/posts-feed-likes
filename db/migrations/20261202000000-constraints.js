module.exports = {
  async up(queryInterface) {
    // поле хранило повтор пароля открытым текстом и приложению не нужно
    await queryInterface.removeColumn('Users', 'passwordAgain');
    await queryInterface.addConstraint('Users', { fields: ['email'], type: 'unique', name: 'users_email_unique' });
    await queryInterface.addConstraint('Likes', { fields: ['userId', 'postId'], type: 'unique', name: 'likes_user_post_unique' });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint('Likes', 'likes_user_post_unique');
    await queryInterface.removeConstraint('Users', 'users_email_unique');
    await queryInterface.addColumn('Users', 'passwordAgain', { type: Sequelize.TEXT });
  },
};
