import purchaseModel from "../models/purchases.js";

//Array de funciones
const purchaseController = {};

//SELECT (solo administrador)
purchaseController.getPurchases = async (req, res) => {
  try {
    const purchases = await purchaseModel.find().populate("customerId");
    return res.status(200).json(purchases);
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//INSERT (Cliente)
purchaseController.insertPurchase = async (req, res) => {
  try {
    //#1- Solicito los datos a guardar
    const {
      customerId,
      quantity,
      purchaseDate,
      total,
      paymentStatus,
      transactionId,
    } = req.body;

    //#2- Llenar el modelo con estos datos
    const newPurchase = new purchaseModel({
      customerId,
      quantity,
      purchaseDate,
      total,
      paymentStatus,
      transactionId,
    });

    //#3- Guardar todo en la base de datos
    await newPurchase.save();

    return res.status(200).json({ message: "Purchase saved" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//UPDATE
purchaseController.updatePurchase = async (req, res) => {
  try {
    //#1- Solicito los nuevos datos
    const {
      customerId,
      quantity,
      purchaseDate,
      total,
      paymentStatus,
      transactionId,
    } = req.body;

    //#2- Actualizo
    const updatedPurchase = await purchaseModel.findByIdAndUpdate(
      req.params.id,
      {
        customerId,
        quantity,
        purchaseDate,
        total,
        paymentStatus,
        transactionId,
      },
      { new: true },
    );

    if (!updatedPurchase) {
      return res.status(404).json({ message: "Purchase not found" });
    }

    return res.status(200).json({ message: "Purchase updated" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//DELETE (solo administrador)
purchaseController.deletePurchase = async (req, res) => {
  try {
    const deletedPurchase = await purchaseModel.findByIdAndDelete(
      req.params.id,
    );

    if (!deletedPurchase) {
      return res.status(404).json({ message: "Purchase not found" });
    }

    return res.status(200).json({ message: "Purchase deleted" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export default purchaseController;
