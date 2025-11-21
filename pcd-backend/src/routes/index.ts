import { Router } from "express";
import multer from "multer";
import tipos from "./tipos.routes";
import subtipos from "./subtipos.routes";
import barreiras from "./barreiras.routes";
import acessibilidades from "./acessibilidades.routes";
import vinculos from "./vinculos.routes";
import vagas from "./vagas.routes";
import empresas from "./empresas.routes";
import candidatos from "./candidatos.routes";
import match from "./match.routes";

import uploadConfig from "../config/multer";

const router = Router();

const upload = multer(uploadConfig.upload("./tmp"));

router.use("/tipos", tipos);
router.use("/subtipos", subtipos);
router.use("/barreiras", barreiras);
router.use("/acessibilidades", acessibilidades);
router.use("/vagas", vagas);
router.use("/empresas", empresas);
// aceita upload opcional de `file` (currículo) e `laudo` (laudo médico)
router.use("/candidatos", upload.fields([{ name: "file", maxCount: 1 }, { name: "laudo", maxCount: 1 }]), candidatos);
router.use("/match", match);
router.use("/", vinculos); // rotas de vínculo

export default router;