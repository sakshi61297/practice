const Allergy = require("../../entities/allergies");

const createAllergy = async (data) => {
  return await Allergy.create(data);
};
const getAllAllergies = async () => {
  return await Allergy.findAll();
};

const getAllergyById = async (id) => {
  return await Allergy.findByPk(id);
};

const updateAllergy = async (id, data) => {

  const allergy = await Allergy.findByPk(id);

  if (!allergy) {
    return null;
  }

  return await allergy.update(data);
};

const deleteAllergy = async (id) => {

  const allergy = await Allergy.findByPk(id);

  if (!allergy) {
    return null;
  }

  await allergy.destroy();

  return true;
};


module.exports = {
  createAllergy,
  getAllAllergies,
  getAllergyById,
  updateAllergy,
  deleteAllergy
};