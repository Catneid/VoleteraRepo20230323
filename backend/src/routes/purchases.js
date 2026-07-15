import express from "express";
import purchaseController from "../controller/purchasesController.js";
import { validateAuthCookie } from "../middlewares/authMiddleware.js";

const router = express.Router();

router
  .route("/")
  //Registrar una compra de boletos (Cliente)
  .post(validateAuthCookie(["customer"]), purchaseController.insertPurchase)
  //Consultar todas las compras (solo administrador)
  .get(validateAuthCookie(["admin"]), purchaseController.getPurchases);

router
  .route("/:id")
  //Actualizar una compra
  .put(validateAuthCookie(["customer", "admin"]), purchaseController.updatePurchase)
  //Eliminar compras (solo administrador)
  .delete(validateAuthCookie(["admin"]), purchaseController.deletePurchase);

export default router;
