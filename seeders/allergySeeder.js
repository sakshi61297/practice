'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {

    await queryInterface.bulkInsert('allergies', [

      {
        allergy_name: "Dust",
        description: "Dust allergy",
        status: "active",
        createdAt: new Date(),
        updatedAt: new Date()
      },

      {
        allergy_name: "Pollen",
        description: "Pollen allergy",
        status: "active",
        createdAt: new Date(),
        updatedAt: new Date()
      },

      {
        allergy_name: "Milk",
        description: "Milk allergy",
        status: "active",
        createdAt: new Date(),
        updatedAt: new Date()
      },

      {
        allergy_name: "Peanut",
        description: "Peanut allergy",
        status: "active",
        createdAt: new Date(),
        updatedAt: new Date()
      }

    ]);

  },
  async down(queryInterface, Sequelize) {
  await queryInterface.bulkDelete('allergies', null, {});

  }
};