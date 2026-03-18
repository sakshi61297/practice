const allergyService = require("./allergyservice");
exports.createAllergy = async (req, res) => {
  try {
    const allergy = await allergyService.createAllergy(req.body);
    res.status(201).json({
      message: "Allergy created successfully",
      data: allergy
    });

  } catch (error) {
    res.status(400).json({
      message: "Error creating allergy",
      error: error.message
    });
}

};
exports.getAllAllergies = async (req, res) => {

  try {
    const allergies = await allergyService.getAllAllergies();
    res.status(200).json(allergies);

  } catch (error) {

    res.status(400).json({
      message: "Error fetching allergies",
      error: error.message
    });

  }

};

exports.getAllergyById = async (req, res) => {

  try {

    const allergy = await allergyService.getAllergyById(req.params.id);

    if (!allergy) {
      return res.status(404).json({ message: "Allergy not found" });
    }

    res.status(200).json(allergy);

  } catch (error) {

    res.status(400).json({
      message: "Error fetching allergy",
      error: error.message
    });

  }

};

exports.updateAllergy = async (req, res) => {

  try {

    const allergy = await allergyService.updateAllergy(req.params.id, req.body);

    if (!allergy) {
      return res.status(404).json({ message: "Allergy not found" });
    }

    res.status(200).json({
      message: "Allergy updated",
      data: allergy
    });

  } catch (error) {

    res.status(500).json({
      message: "Error updating allergy",
      error: error.message
    });

  }

};

exports.deleteAllergy = async (req, res) => {

  try {

    const deleted = await allergyService.deleteAllergy(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Allergy not found" });
    }

    res.status(200).json({
      message: "Allergy deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: "Error deleting allergy",
      error: error.message
    });
  }
};